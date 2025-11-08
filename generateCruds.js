const fs = require('fs');
const path = require('path');
const CrudGenerator = require('./utils/crudGenerator');

// Script para generar CRUDs basado en un script SQL
class SqlParser {
  static parseCreateTable(sqlScript) {
    const tables = [];
    
    // Expresión regular para encontrar CREATE TABLE statements
    const createTableRegex = /CREATE\s+TABLE\s+(\w+)\s*\(([\s\S]*?)\);/gi;
    
    let match;
    while ((match = createTableRegex.exec(sqlScript)) !== null) {
      const tableName = match[1].toLowerCase();
      const columnsText = match[2];
      
      const fields = this.parseColumns(columnsText);
      
      tables.push({
        name: tableName,
        fields: fields
      });
    }
    
    return tables;
  }
  
  static parseColumns(columnsText) {
    const fields = [];
    const lines = columnsText.split('\n').map(line => line.trim());
    
    for (const line of lines) {
      if (line && !line.startsWith('CONSTRAINT') && !line.startsWith('PRIMARY KEY') && !line.startsWith('FOREIGN KEY')) {
        const columnMatch = line.match(/(\w+)\s+([^,\s]+)(.*)$/);
        if (columnMatch) {
          const fieldName = columnMatch[1];
          const fieldType = columnMatch[2];
          const constraints = columnMatch[3] || '';
          
          fields.push({
            name: fieldName,
            type: fieldType,
            nullable: !constraints.includes('NOT NULL'),
            primary: constraints.includes('PRIMARY KEY'),
            unique: constraints.includes('UNIQUE')
          });
        }
      }
    }
    
    return fields;
  }
}

// Función principal para generar todos los CRUDs
async function generateAllCruds(sqlScript) {
  try {
    console.log('🔍 Analizando script SQL...');
    
    const tables = SqlParser.parseCreateTable(sqlScript);
    
    console.log(`📊 Encontradas ${tables.length} tablas:`);
    tables.forEach(table => {
      console.log(`  - ${table.name} (${table.fields.length} campos)`);
    });
    
    console.log('\n🏗️  Generando CRUDs...');
    
    // Generar CRUD para cada tabla (excepto usuarios que ya existe)
    for (const table of tables) {
      if (table.name !== 'usuarios') {
        await CrudGenerator.createCrudFiles(table.name, table.fields);
      } else {
        console.log(`⚠️  Tabla 'usuarios' omitida (ya implementada manualmente)`);
      }
    }
    
    // Actualizar app.js con las nuevas rutas
    updateAppWithRoutes(tables.filter(t => t.name !== 'usuarios'));
    
    console.log('\n✅ ¡CRUDs generados exitosamente!');
    console.log('\n📝 No olvides:');
    console.log('1. Ejecutar el script SQL en tu base de datos PostgreSQL');
    console.log('2. Reiniciar el servidor: npm run dev');
    console.log('3. Probar los endpoints generados');
    
  } catch (error) {
    console.error('❌ Error generando CRUDs:', error);
  }
}

function updateAppWithRoutes(tables) {
  const appPath = path.join(__dirname, 'app.js');
  let appContent = fs.readFileSync(appPath, 'utf8');
  
  // Generar imports de rutas
  const routeImports = tables.map(table => 
    `const ${table.name}Routes = require('./routes/${table.name}');`
  ).join('\n');
  
  // Generar uso de rutas
  const routeUsage = tables.map(table => 
    `app.use(\`\${apiPrefix}/${table.name}\`, ${table.name}Routes);`
  ).join('\n');
  
  // Insertar imports después de las rutas existentes
  const importInsertPoint = appContent.indexOf('const authRoutes = require');
  if (importInsertPoint !== -1) {
    const afterAuthImport = appContent.indexOf('\n', importInsertPoint) + 1;
    appContent = appContent.slice(0, afterAuthImport) + 
                routeImports + '\n' + 
                appContent.slice(afterAuthImport);
  }
  
  // Insertar rutas después de las rutas de auth
  const routeInsertPoint = appContent.indexOf('app.use(`${apiPrefix}/auth`, authRoutes);');
  if (routeInsertPoint !== -1) {
    const afterAuthRoute = appContent.indexOf('\n', routeInsertPoint) + 1;
    appContent = appContent.slice(0, afterAuthRoute) + 
                '\n// Rutas CRUD generadas automáticamente\n' +
                routeUsage + '\n' + 
                appContent.slice(afterAuthRoute);
  }
  
  fs.writeFileSync(appPath, appContent);
  console.log('✅ app.js actualizado con nuevas rutas');
}

// Exportar para uso externo
module.exports = {
  generateAllCruds,
  SqlParser
};

// Si se ejecuta directamente
if (require.main === module) {
  console.log('📋 Generador de CRUDs para SigeexBack');
  console.log('💡 Para usar este script, proporciona tu script SQL de la base de datos');
  console.log('\nUso:');
  console.log('const { generateAllCruds } = require("./generateCruds.js");');
  console.log('generateAllCruds(tuScriptSQL);');
}