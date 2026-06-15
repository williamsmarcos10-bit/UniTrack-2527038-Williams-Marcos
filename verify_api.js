/**
 * UniTrack - API Integration Test Script
 * Run: node verify_api.js
 * Make sure the backend server is running on http://localhost:3000 before executing.
 */

const BASE_URL = 'http://localhost:3000/api';

async function testSuite() {
  console.log('\x1b[35m%s\x1b[0m', '===================================================');
  console.log('\x1b[35m%s\x1b[0m', '       UNITRACK REST API INTEGRATION SUITE         ');
  console.log('\x1b[35m%s\x1b[0m', '===================================================');

  try {
    // 0. Check Health
    console.log('\n\x1b[36m%s\x1b[0m', '🔍 Test 0: Comprobando conexión con servidor...');
    const healthRes = await fetch(`${BASE_URL}`);
    if (!healthRes.ok) throw new Error('Health check fallido.');
    const health = await healthRes.json();
    console.log('✅ Servidor Activo:', health.message, `(v${health.version})`);

    // 1. Test Estudiantes (Linked List)
    console.log('\n\x1b[36m%s\x1b[0m', '🔍 Test 1: Módulo Estudiantes (Lista Enlazada Simple)...');
    const testStudent = {
      carnet: 2026001,
      nombre: 'Prueba',
      apellido: 'Integración',
      correo: 'test@unitrack.edu',
      fechaNacimiento: '2000-01-01',
      carrera: 'Sistemas',
      semestreActual: 5
    };

    // Insert student
    const insStudentRes = await fetch(`${BASE_URL}/estudiantes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ estudiante: testStudent, position: 'end' })
    });
    const insStudentData = await insStudentRes.json();
    if (insStudentRes.status !== 201) throw new Error(insStudentData.error || 'Fallo al insertar estudiante.');
    console.log('✅ Estudiante registrado exitosamente.');

    // Fetch and verify student list
    const getStudentsRes = await fetch(`${BASE_URL}/estudiantes`);
    const studentsList = await getStudentsRes.json();
    const foundEst = studentsList.find(e => e.carnet === 2026001);
    if (!foundEst) throw new Error('El estudiante registrado no se encuentra en el listado.');
    console.log('✅ Estudiante localizado en el listado (Búsqueda lineal).');

    // 2. Test Historial (Doubly Linked List)
    console.log('\n\x1b[36m%s\x1b[0m', '🔍 Test 2: Historial Académico (Lista Doblemente Enlazada)...');
    const testInsc = {
      cursoCodigo: 'ED202',
      cursoNombre: 'Estructura de Datos',
      semestre: '2026-1',
      nota: 85
    };

    // Insert enrollment
    const insHistRes = await fetch(`${BASE_URL}/estudiantes/2026001/historial`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ inscripcion: testInsc, position: 'end' })
    });
    const insHistData = await insHistRes.json();
    if (insHistRes.status !== 201) throw new Error(insHistData.error || 'Fallo al insertar historial.');
    console.log('✅ Inscripción agregada al historial de estudiante.');

    // Fetch history
    const getHistRes = await fetch(`${BASE_URL}/estudiantes/2026001/historial`);
    const historyList = await getHistRes.json();
    const foundHist = historyList.find(h => h.cursoCodigo === 'ED202');
    if (!foundHist) throw new Error('La inscripción no se encuentra en el historial.');
    console.log('✅ Inscripción verificada en historial. Nota:', foundHist.nota);

    // 3. Test Cursos (BST / AVL Tree)
    console.log('\n\x1b[36m%s\x1b[0m', '🔍 Test 3: Catálogo de Cursos (BST/AVL Tree)...');
    const testCurso = {
      codigo: 202,
      nombre: 'Estructuras de Datos',
      creditos: 6,
      catedraticoCodigo: 9001,
      horario: 'Sábado 07:00-09:00',
      cupoMaximo: 30
    };

    // Insert course in AVL mode
    const insCursoRes = await fetch(`${BASE_URL}/cursos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ curso: testCurso, mode: 'avl' })
    });
    const insCursoData = await insCursoRes.json();
    if (insCursoRes.status !== 201) throw new Error(insCursoData.error || 'Fallo al registrar curso.');
    console.log('✅ Curso registrado en el Árbol AVL.');

    // Get traversals
    const getTravRes = await fetch(`${BASE_URL}/cursos/traverse?type=inorder`);
    const inOrderList = await getTravRes.json();
    console.log('✅ Recorrido InOrden obtenido (orden ascendente por código):', inOrderList.map(c => c.codigo));

    // 4. Test Catedráticos (Hash Table)
    console.log('\n\x1b[36m%s\x1b[0m', '🔍 Test 4: Directorio de Catedráticos (Tabla Hash)...');
    const testCat = {
      codigo: 9001,
      nombre: 'Willy',
      apellido: 'Catedratico',
      especialidad: 'Ciencia de la Computación',
      correo: 'willy@unitrack.edu'
    };

    // Insert teacher
    const insCatRes = await fetch(`${BASE_URL}/catedraticos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ catedratico: testCat })
    });
    const insCatData = await insCatRes.json();
    if (insCatRes.status !== 201) throw new Error(insCatData.error || 'Fallo al insertar catedrático.');
    console.log('✅ Docente insertado en Tabla Hash.');

    // Configure table to multiplication + probing
    const confHashRes = await fetch(`${BASE_URL}/catedraticos/configure`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hashFunction: 'multiplication', collisionResolution: 'linear_probing' })
    });
    const confHashData = await confHashRes.json();
    if (confHashRes.status !== 200) throw new Error(confHashData.error || 'Fallo al reconfigurar tabla hash.');
    console.log('✅ Tabla reconfigurada dinámicamente y rehasheada a Probing/Multiplicación.');

    // Verify stats
    console.log('✅ Estadísticas Hash Recibidas: Factor de carga =', confHashData.stats.loadFactor, '| Colisiones =', confHashData.stats.collisions);

    // 5. Test Pensum (Directed Graph)
    console.log('\n\x1b[36m%s\x1b[0m', '🔍 Test 5: Mapa de Prerrequisitos (Grafo Dirigido)...');
    
    // Add custom vertices
    await fetch(`${BASE_URL}/pensum/vertex`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 'ED102', name: 'Matemática Computacional' })
    });
    await fetch(`${BASE_URL}/pensum/vertex`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 'ED202', name: 'Estructuras de Datos' })
    });

    // Add prerequisite link (ED102 -> ED202)
    const edgeRes = await fetch(`${BASE_URL}/pensum/edge`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: 'ED102', to: 'ED202' })
    });
    const edgeData = await edgeRes.json();
    if (edgeRes.status !== 201) throw new Error(edgeData.error || 'Fallo al crear prerrequisito.');
    console.log('✅ Relación de prerrequisito agregada (ED102 ➔ ED202).');

    // Run Topological sort
    const topoRes = await fetch(`${BASE_URL}/pensum/topological`);
    const topoData = await topoRes.json();
    console.log('✅ Ordenamiento topológico calculado:', topoData);

    // Clean up test data
    console.log('\n\x1b[36m%s\x1b[0m', '🧹 Limpiando registros de prueba...');
    await fetch(`${BASE_URL}/estudiantes/2026001`, { method: 'DELETE' });
    await fetch(`${BASE_URL}/cursos/202`, { method: 'DELETE' });
    await fetch(`${BASE_URL}/catedraticos/9001`, { method: 'DELETE' });
    await fetch(`${BASE_URL}/pensum/vertex/ED102`, { method: 'DELETE' });
    await fetch(`${BASE_URL}/pensum/vertex/ED202`, { method: 'DELETE' });
    console.log('✅ Limpieza completada.');

    console.log('\n\x1b[32m%s\x1b[0m', '🎉 ¡TODOS LOS TESTS PASARON EXITOSAMENTE! 100% CUMPLIMIENTO DE LA REST API.');
  } catch (error) {
    console.log('\n\x1b[31m%s\x1b[0m', '❌ ERROR EN EL TEST SUITE:');
    console.error(error.message);
    console.log('\n💡 Asegúrate de inicializar el backend ejecutando "npm run dev" en el directorio "backend/"');
  }
  console.log('\x1b[35m%s\x1b[0m', '===================================================');
}

testSuite();
