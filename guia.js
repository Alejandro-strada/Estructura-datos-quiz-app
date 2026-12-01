// Cada paso enlaza una línea de C++ con el estado de una ejecución concreta.
const ejemplos = [
  {
    titulo: 'Recursión y algoritmos · Suma recursiva',
    entrada: 'Sigue la llamada suma(2). Observa cuándo baja el argumento y cuándo empieza a regresar el resultado.',
    codigo: ['int suma(int n) {', '  if (n == 0) return 0;', '  return n + suma(n - 1);', '}'],
    pasos: [
      [1,'La función recibe una copia del entero 2.','n = 2'],
      [2,'El argumento es distinto de cero. Sigue a la línea 3.','2 == 0 → falso'],
      [3,'Para sumar, esta llamada necesita el valor de suma(1). Queda en espera.','2 + suma(1)'],
      [1,'Se abre otra llamada, con su propio argumento.','n = 1'],
      [2,'Todavía no se alcanza el caso base.','1 == 0 → falso'],
      [3,'La segunda llamada espera el resultado de suma(0).','2 + (1 + suma(0))'],
      [1,'Se entra por tercera vez, ahora con cero.','n = 0'],
      [2,'El caso base devuelve cero inmediatamente.','suma(0) → 0'],
      [3,'Se reanuda la llamada con n igual a 1 y termina su suma.','suma(1) → 1 + 0 = 1'],
      [3,'La llamada inicial recibe 1 y devuelve el resultado final. La llave de la línea 4 delimita el final de la función.','suma(2) → 2 + 1 = 3']
    ]
  },
  {
    titulo: 'Apuntadores y listas · Insertar al inicio',
    entrada: 'Nodo tiene dos campos en este orden: valor y sig. Ambos nodos siguen vivos durante el ejemplo.',
    codigo: ['Nodo a{7, nullptr};','Nodo* cabeza = &a;','Nodo b{4, cabeza};','cabeza = &b;','cout << cabeza->sig->valor;'],
    pasos: [
      [1,'Crea el nodo a con valor 7. nullptr indica que la lista termina aquí.','a(7) → nullptr'],
      [2,'El operador & obtiene la dirección de a. cabeza guarda esa dirección.','cabeza → a(7)'],
      [3,'Crea b con valor 4 y copia en b.sig la dirección que contiene cabeza.','b(4) → a(7) · cabeza → a'],
      [4,'Mueve la cabeza al nuevo nodo. El enlace de b mantiene accesible a.','cabeza → b(4) → a(7) → nullptr'],
      [5,'Desde b sigue el enlace sig hasta a y lee su campo valor.','Salida → 7']
    ]
  },
  {
    titulo: 'Pilas y filas · Comparar el orden de salida',
    entrada: 'Inserta los mismos valores en una pila y en una fila. En los estados, el tope de la pila está a la derecha y el frente de la fila a la izquierda.',
    codigo: ['stack<int> pila;', 'queue<int> fila;', 'for (int x : {4, 7}) {','  pila.push(x);','  fila.push(x);','}','cout << pila.top() << " " << fila.front();','pila.pop();','fila.pop();'],
    pasos: [
      [1,'Crea una pila vacía.','pila = []'],
      [2,'Crea una fila vacía.','fila = []'],
      [3,'El ciclo toma el primer valor.','x = 4'],
      [4,'Coloca 4 en el tope.','pila = [4]'],
      [5,'Agrega 4 al final de la fila.','fila = [4]'],
      [6,'Termina la primera vuelta y regresa al encabezado del ciclo.','pila = [4] · fila = [4]'],
      [3,'El ciclo toma el segundo valor.','x = 7'],
      [4,'Coloca 7 encima de 4.','pila = [4, 7]'],
      [5,'Agrega 7 detrás de 4.','fila = [4, 7]'],
      [6,'Ya se procesaron los dos valores. La ejecución continúa después del ciclo.','pila = [4, 7] · fila = [4, 7]'],
      [7,'top consulta el último en entrar. front consulta el primero. Ambas operaciones conservan los elementos.','Salida → 7 4'],
      [8,'Retira el tope, que era 7.','pila = [4]'],
      [9,'Retira el frente, que era 4.','fila = [7]']
    ]
  },
  {
    titulo: 'Árboles · Buscar en un BST',
    entrada: 'Busca 6 en el árbol del cuestionario. La raíz es 8, su hijo izquierdo es 3 y el hijo derecho de 3 es 6.',
    codigo: ['Arbol* p = raiz;', 'while (p && p->v != 6) {','  if (6 < p->v) p = p->izq;', '  else p = p->der;', '}', 'cout << (p != nullptr);'],
    pasos: [
      [1,'El apuntador de búsqueda empieza en la raíz.','p → 8'],
      [2,'El nodo existe y 8 es distinto de 6. Entra al ciclo.','8 != 6 → verdadero'],
      [3,'Como 6 es menor que 8, baja al hijo izquierdo. Se omite el else.','p → 3'],
      [5,'Termina esta vuelta y vuelve a comprobar la condición.','p → 3'],
      [2,'El nodo 3 existe y aún no contiene el valor buscado.','3 != 6 → verdadero'],
      [3,'6 es mayor que 3. La condición es falsa y se pasa al else.','p → 3'],
      [4,'Avanza al hijo derecho del nodo 3.','p → 6'],
      [5,'Vuelve al encabezado del ciclo con el nuevo apuntador.','p → 6'],
      [2,'Ahora los valores coinciden y el ciclo termina.','6 != 6 → falso'],
      [6,'El apuntador conserva la dirección del nodo encontrado. Con el formato predeterminado, cout imprime verdadero como 1.','Salida → 1']
    ]
  },
  {
    titulo: 'Heaps y grafos · Extraer el máximo',
    entrada: 'La cola de prioridad predeterminada de C++ deja el mayor valor en el tope. Observa cómo cambia con cada operación.',
    codigo: ['priority_queue<int> h;', 'h.push(12);','h.push(18);','h.push(15);','cout << h.top() << " ";','h.pop();','cout << h.top();'],
    pasos: [
      [1,'Crea una cola de prioridad de enteros vacía.','tamaño = 0'],
      [2,'Inserta el primer valor. Ya es el máximo.','tope = 12'],
      [3,'Al insertar 18, la estructura se reorganiza para dejarlo en el tope.','tope = 18 · tamaño = 2'],
      [4,'15 también entra, pero 18 sigue siendo mayor.','tope = 18 · tamaño = 3'],
      [5,'Consulta e imprime el máximo seguido de un espacio.','Salida parcial → 18'],
      [6,'Elimina 18. Entre 12 y 15, el nuevo máximo es 15.','tope = 15 · tamaño = 2'],
      [7,'Lee e imprime el nuevo tope.','Salida completa → 18 15']
    ]
  },
  {
    titulo: 'Ampliación · Resolver una colisión de hash',
    entrada: 'Inserta 7 en una tabla de cinco celdas mediante sondeo lineal. −1 marca una celda libre. Hay espacio y 7 todavía no aparece.',
    codigo: ['int tabla[5] = {-1, -1, 2, -1, -1};','int clave = 7;', 'int i = clave % 5;', 'while (tabla[i] != -1)', '  i = (i + 1) % 5;', 'tabla[i] = clave;'],
    pasos: [
      [1,'Solo el índice 2 está ocupado, con el valor 2.','tabla = [−1, −1, 2, −1, −1]'],
      [2,'Guarda la clave que se quiere insertar.','clave = 7'],
      [3,'El residuo de dividir entre cinco da la posición inicial.','i = 7 % 5 = 2'],
      [4,'La celda contiene 2. La colisión obliga a probar otra posición.','tabla[2] = 2'],
      [5,'Avanza una celda. El módulo permitiría volver a 0 al pasar el último índice.','i = 3'],
      [4,'En el índice 3 se encuentra la marca de celda libre. Sale del ciclo.','tabla[3] = −1'],
      [6,'Escribe la clave en esa celda y conserva el valor anterior del índice 2.','tabla = [−1, −1, 2, 7, −1]']
    ]
  }
];

const selectorEjemplo = byId('ejemplo');
let pasoActual = 0;
ejemplos.forEach((ejemplo, i) => selectorEjemplo.add(new Option(ejemplo.titulo, i)));

function mostrarPaso() {
  const ejemplo = ejemplos[selectorEjemplo.selectedIndex];
  const [linea, texto, estado] = ejemplo.pasos[pasoActual];
  Array.from(byId('lineas').children).forEach((item, i) => item.classList.toggle('actual', i + 1 === linea));
  byId('paso').textContent = 'Paso ' + (pasoActual + 1) + ' de ' + ejemplo.pasos.length + ' · Línea ' + linea;
  byId('explica').textContent = texto;
  byId('estado').textContent = estado;
  byId('anterior').disabled = pasoActual === 0;
  byId('siguiente').textContent = pasoActual === ejemplo.pasos.length - 1 ? 'Volver al primer paso' : 'Siguiente paso →';
}

function cargarEjemplo() {
  const ejemplo = ejemplos[selectorEjemplo.selectedIndex];
  byId('nombre').textContent = ejemplo.titulo.split(' · ')[1];
  byId('entrada').textContent = ejemplo.entrada;
  const lineas = ejemplo.codigo.map(texto => {
    const item = document.createElement('li');
    const code = document.createElement('code');
    code.textContent = texto;
    item.append(code);
    return item;
  });
  byId('lineas').replaceChildren(...lineas);
  pasoActual = 0;
  mostrarPaso();
}

function cambiarVista() {
  const guia = location.hash === '#codigo';
  byId('codigo').hidden = !guia;
  byId('practica').hidden = guia;
  byId('ver-guia').setAttribute('aria-current', guia ? 'page' : 'false');
  byId('ver-practica').setAttribute('aria-current', guia ? 'false' : 'page');
}
byId('anterior').onclick = () => { pasoActual--; mostrarPaso(); };
byId('siguiente').onclick = () => {
  pasoActual = (pasoActual + 1) % ejemplos[selectorEjemplo.selectedIndex].pasos.length;
  mostrarPaso();
};
selectorEjemplo.onchange = cargarEjemplo;
window.addEventListener('hashchange', cambiarVista);
cargarEjemplo();
cambiarVista();
