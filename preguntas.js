const preguntas = [
  {
    "topic": 1,
    "title": "Pregunta de examen",
    "q": "¿Qué valor devuelve la llamada sumaPares(4)?",
    "code": "int sumaPares(int n) {\n    if (n == 0)\n        return 0;\n    return 2 * n + sumaPares(n - 1);\n}",
    "context": "",
    "opts": [
      "8",
      "16",
      "20",
      "24"
    ],
    "a": 2,
    "why": "Al desarrollar las llamadas obtienes 8 + 6 + 4 + 2 + 0."
  },
  {
    "topic": 1,
    "title": "Pregunta de examen",
    "q": "¿Cuántas comparaciones, como máximo, requiere una búsqueda binaria exitosa en un arreglo ordenado de 31 elementos?",
    "code": "",
    "context": "",
    "opts": [
      "4",
      "5",
      "15",
      "31"
    ],
    "a": 1,
    "why": "Las mitades tienen como máximo 31, 15, 7, 3 y 1 elementos. Se revisa un punto medio en cada paso."
  },
  {
    "topic": 1,
    "title": "Pregunta de examen",
    "q": "¿Cuál será el arreglo después de la primera pasada de Selection Sort ascendente sobre [29, 14, 35, 8, 21]?",
    "code": "",
    "context": "",
    "opts": [
      "14, 29, 35, 8, 21",
      "8, 14, 21, 29, 35",
      "29, 14, 35, 8, 21",
      "8, 14, 35, 29, 21"
    ],
    "a": 3,
    "why": "El mínimo es 8. Al intercambiarlo con 29, las otras tres posiciones se conservan."
  },
  {
    "topic": 2,
    "title": "Pregunta de examen",
    "q": "En el peor caso, ¿cuál es el número de comparaciones necesarias para buscar un elemento en una lista enlazada de longitud n?",
    "code": "",
    "context": "",
    "opts": [
      "O(1)",
      "O(n)",
      "O(log n)",
      "O(n²)"
    ],
    "a": 1,
    "why": "En el peor caso se visita cada nodo una vez."
  },
  {
    "topic": 2,
    "title": "Pregunta de examen",
    "q": "¿Cuál de las siguientes instrucciones regresa la dirección de memoria de una variable entera a?",
    "code": "",
    "context": "",
    "opts": [
      "*a",
      "a",
      "&a",
      "address of(a)"
    ],
    "a": 2,
    "why": "El operador & obtiene la dirección del objeto."
  },
  {
    "topic": 2,
    "title": "Pregunta de examen",
    "q": "Dado un apuntador al primer y último nodo de una lista simplemente ligada, ¿cuál de las siguientes operaciones son dependientes de la longitud de la lista?",
    "code": "",
    "context": "",
    "opts": [
      "Borrar el primer elemento de la lista.",
      "Borrar el último elemento de la lista.",
      "Insertar un nuevo elemento al inicio de la lista.",
      "Insertar un nuevo elemento al final de la lista."
    ],
    "a": 1,
    "why": "Para borrar el último nodo hay que encontrar su predecesor recorriendo la lista."
  },
  {
    "topic": 3,
    "title": "Pregunta de examen",
    "q": "¿Cuál de los siguientes enunciados acerca de la implementación de una pila usando listas ligadas es CIERTO?",
    "code": "",
    "context": "",
    "opts": [
      "En la operación push, si los nuevos nodos son insertados al inicio de la lista, entonces en la operación pop, los nodos deben ser removidos del final de la misma.",
      "En la operación push, si los nuevos nodos son insertados al final de la lista, entonces en la operación pop, los nodos deben ser removidos del inicio de la misma.",
      "En la operación push, si los nuevos nodos son insertados al inicio de la lista, entonces en la operación pop, los nodos deben ser removidos del inicio de la misma.",
      "Ninguno de los mencionados."
    ],
    "a": 2,
    "why": "Una pila retira primero el último elemento insertado. Ambas operaciones se hacen sobre la cabeza."
  },
  {
    "topic": 4,
    "title": "Pregunta de examen",
    "q": "¿Cuál de los siguientes indica cómo se debe hacer el recorrido inorder en un árbol binario?",
    "code": "",
    "context": "",
    "opts": [
      "Izquierdo, derecho, padre.",
      "Padre, izquierdo, derecho.",
      "Izquierdo, padre, derecho.",
      "Ninguno de los anteriores."
    ],
    "a": 2,
    "why": "Inorder visita el subárbol izquierdo, el nodo actual y el subárbol derecho."
  },
  {
    "topic": 4,
    "title": "Pregunta de examen",
    "q": "Si el recorrido inorder de un árbol es d b e a f c g y el recorrido preorder del mismo es a b d e c f g, ¿cuál sería su recorrido postorder?",
    "code": "",
    "context": "",
    "opts": [
      "d e b f g c a",
      "e d b g f c a",
      "e d b f g c a",
      "d e f g b c a"
    ],
    "a": 0,
    "why": "El preorden identifica a como raíz. Sus subárboles producen d e b y f g c en postorden, y la raíz se visita al final."
  },
  {
    "topic": 4,
    "title": "Pregunta de examen",
    "q": "¿Qué es un árbol binario completo?",
    "code": "",
    "context": "",
    "opts": [
      "Cada nodo tiene exactamente cero o dos hijos.",
      "Un árbol binario que está completamente lleno, con la posible excepción del nivel inferior, el cual se llena de derecha a izquierda.",
      "Un árbol binario que está completamente lleno, con la posible excepción del nivel inferior, el cual se llena de izquierda a derecha.",
      "Un árbol en el que todos los nodos tienen grado 2."
    ],
    "a": 2,
    "why": "Los niveles anteriores al último están llenos. El último se ocupa desde la izquierda."
  },
  {
    "topic": 5,
    "title": "Pregunta de examen",
    "q": "Si G es un grafo dirigido con 20 vértices, ¿cuántas localidades debe tener la matriz de adyacencia que se utilizaría para representar a G?",
    "code": "",
    "context": "",
    "opts": [
      "40",
      "400",
      "20",
      "200"
    ],
    "a": 1,
    "why": "Una matriz de adyacencia reserva una celda para cada par ordenado de vértices. Son 20 × 20 = 400."
  },
  {
    "topic": 5,
    "title": "Pregunta de examen",
    "q": "La estructura de datos requerida para un BFS es:",
    "code": "",
    "context": "",
    "opts": [
      "Fila.",
      "Pila.",
      "Árbol.",
      "Arreglo."
    ],
    "a": 0,
    "why": "BFS procesa primero los vértices descubiertos antes. Una fila conserva ese orden."
  },
  {
    "topic": 5,
    "title": "Pregunta de examen",
    "q": "En un max-heap, ¿en qué nodo se encuentra siempre el elemento con la clave más grande?",
    "code": "",
    "context": "",
    "opts": [
      "Nodo hoja.",
      "Primer nodo del subárbol izquierdo.",
      "Primer nodo del subárbol derecho.",
      "Nodo raíz."
    ],
    "a": 3,
    "why": "En un max-heap cada padre es mayor o igual que sus hijos. Por eso el máximo está en la raíz."
  },
  {
    "topic": 2,
    "title": "Arreglos y referencias",
    "context": "Dos nombres pueden dar acceso a la misma celda.",
    "code": "int a[] = {6, 2, 9, 4};\nint& r = a[1];\nint x = r;\nr += a[3];\ncout << a[1] << ' ' << x;",
    "q": "¿Qué imprime?",
    "opts": [
      "6 2",
      "2 2",
      "2 6",
      "6 6"
    ],
    "a": 0,
    "why": "r modifica la segunda celda. x conserva la copia del valor original."
  },
  {
    "topic": 2,
    "title": "Arreglos y referencias",
    "context": "Dos nombres pueden dar acceso a la misma celda.",
    "code": "int a[] = {6, 2, 9, 4};\nint& r = a[1];\nint x = r;\nr += a[3];\ncout << a[1] << ' ' << x;",
    "q": "Si la última línea se sustituye por cout << a[4], ¿qué ocurre?",
    "opts": [
      "Imprime 4",
      "Siempre lanza una excepción",
      "Comportamiento indefinido",
      "Imprime 0"
    ],
    "a": 2,
    "why": "El último índice válido es 3. Un arreglo nativo de C++ no comprueba ese límite."
  },
  {
    "topic": 3,
    "title": "Operaciones de pila I",
    "context": "Sigue las operaciones desde el fondo hasta el tope.",
    "code": "stack<int> s;\ns.push(8);\ns.push(3);\nint a = s.top();\ns.pop();\ns.push(a + 2);\ncout << s.top() << ' ' << s.size();",
    "q": "¿Qué imprime?",
    "opts": [
      "3 1",
      "5 2",
      "5 3",
      "8 2"
    ],
    "a": 1,
    "why": "Sale el 3 y entra el 5. El 8 sigue en el fondo."
  },
  {
    "topic": 3,
    "title": "Operaciones de pila I",
    "context": "Sigue las operaciones desde el fondo hasta el tope.",
    "code": "stack<int> s;\ns.push(8);\ns.push(3);\nint a = s.top();\ns.pop();\ns.push(a + 2);\ncout << s.top() << ' ' << s.size();",
    "q": "¿Qué línea podrías añadir para que el 8 quede en el tope?",
    "opts": [
      "s.pop();",
      "s.size();",
      "s.top();",
      "s.push(8); s.pop();"
    ],
    "a": 0,
    "why": "Un pop quita el 5. Consultar el tope o el tamaño conserva la pila."
  },
  {
    "topic": 3,
    "title": "Operaciones de pila II",
    "context": "Un verificador debe emparejar los delimitadores en el orden correcto.",
    "code": "stack<char> s;\nbool ok = true;\nfor (char c : string(\"([)]\")) {\n    if (c == '(' || c == '[') s.push(c);\n    else {\n        char abre = (c == ')') ? '(' : '[';\n        if (s.empty() || s.top() != abre) {\n            ok = false;\n            break;\n        }\n        s.pop();\n    }\n}\ncout << (ok && s.empty());",
    "q": "¿Qué imprime el verificador?",
    "opts": [
      "1",
      "0",
      "Falla al consultar una pila vacía",
      "2"
    ],
    "a": 1,
    "why": "Al leer el primer paréntesis de cierre, el tope todavía es un corchete."
  },
  {
    "topic": 3,
    "title": "Operaciones de pila II",
    "context": "Un verificador debe emparejar los delimitadores en el orden correcto.",
    "code": "stack<char> s;\nbool ok = true;\nfor (char c : string(\"([)]\")) {\n    if (c == '(' || c == '[') s.push(c);\n    else {\n        char abre = (c == ')') ? '(' : '[';\n        if (s.empty() || s.top() != abre) {\n            ok = false;\n            break;\n        }\n        s.pop();\n    }\n}\ncout << (ok && s.empty());",
    "q": "Si la entrada cambia a \"([]\", ¿qué detecta la expresión final?",
    "opts": [
      "Queda un delimitador sin cerrar",
      "El primer carácter es inválido",
      "Hay dos pares completos",
      "Sobra un cierre"
    ],
    "a": 0,
    "why": "Se retira el corchete y queda el paréntesis de apertura en la pila."
  },
  {
    "topic": 3,
    "title": "Operaciones de pila III",
    "context": "Una calculadora recibe una expresión posfija con operandos de un dígito.",
    "code": "stack<int> s;\nfor (char c : string(\"82-3*\")) {\n    if (c >= '0' && c <= '9') s.push(c - '0');\n    else {\n        int b = s.top(); s.pop();\n        int a = s.top(); s.pop();\n        s.push(c == '-' ? a - b : a * b);\n    }\n}\ncout << s.top();",
    "q": "¿Qué resultado queda?",
    "opts": [
      "18",
      "2",
      "-18",
      "48"
    ],
    "a": 0,
    "why": "La resta usa 8 como operando izquierdo. Después se multiplica 6 por 3."
  },
  {
    "topic": 3,
    "title": "Operaciones de pila III",
    "context": "Una calculadora recibe una expresión posfija con operandos de un dígito.",
    "code": "stack<int> s;\nfor (char c : string(\"82-3*\")) {\n    if (c >= '0' && c <= '9') s.push(c - '0');\n    else {\n        int b = s.top(); s.pop();\n        int a = s.top(); s.pop();\n        s.push(c == '-' ? a - b : a * b);\n    }\n}\ncout << s.top();",
    "q": "¿Qué expresión infija describe la entrada?",
    "opts": [
      "(8 - 2) * 3",
      "(2 - 8) * 3",
      "8 * (3 - 2)",
      "8 - (2 * 3)"
    ],
    "a": 0,
    "why": "El operador de resta se procesa antes de leer el 3."
  },
  {
    "topic": 3,
    "title": "Operaciones de fila",
    "context": "Representa la fila de frente a fondo después de cada vuelta.",
    "code": "queue<int> q;\nfor (int x : {4, 7, 1}) q.push(x);\nfor (int i = 0; i < 2; ++i) {\n    int x = q.front();\n    q.pop();\n    q.push(x + 1);\n}\ncout << q.front() << ' ' << q.back();",
    "q": "¿Qué imprime?",
    "opts": [
      "8 1",
      "1 7",
      "1 8",
      "5 8"
    ],
    "a": 2,
    "why": "Las filas sucesivas son [7,1,5] y [1,5,8]."
  },
  {
    "topic": 3,
    "title": "Operaciones de fila",
    "context": "Representa la fila de frente a fondo después de cada vuelta.",
    "code": "queue<int> q;\nfor (int x : {4, 7, 1}) q.push(x);\nfor (int i = 0; i < 2; ++i) {\n    int x = q.front();\n    q.pop();\n    q.push(x + 1);\n}\ncout << q.front() << ' ' << q.back();",
    "q": "Si se ejecuta otra vuelta, ¿cuál queda al frente?",
    "opts": [
      "8",
      "5",
      "1",
      "2"
    ],
    "a": 1,
    "why": "Sale el 1 y se agrega 2 al fondo. El 5 pasa al frente."
  },
  {
    "topic": 2,
    "title": "Listas simples I",
    "context": "Los tres objetos viven hasta que termina el fragmento.",
    "code": "Nodo c{9, nullptr}, b{5, &c}, a{2, &b};\nNodo* head = &a;\nNodo* p = head;\np = p->sig;\np->valor += 4;\ncout << head->valor << ' ' << head->sig->valor;",
    "q": "¿Qué imprime?",
    "opts": [
      "2 9",
      "2 5",
      "9 9",
      "5 9"
    ],
    "a": 0,
    "why": "p avanza hasta b. Se modifica b y head sigue apuntando a a."
  },
  {
    "topic": 2,
    "title": "Listas simples I",
    "context": "Los tres objetos viven hasta que termina el fragmento.",
    "code": "Nodo c{9, nullptr}, b{5, &c}, a{2, &b};\nNodo* head = &a;\nNodo* p = head;\np = p->sig;\np->valor += 4;\ncout << head->valor << ' ' << head->sig->valor;",
    "q": "Con solo head y n nodos, ¿cuánto cuesta encontrar el último en el peor caso?",
    "opts": [
      "Θ(n²)",
      "Θ(n)",
      "Θ(log n)",
      "Θ(1)"
    ],
    "a": 1,
    "why": "Se sigue un enlace por nodo hasta encontrar el enlace nulo."
  },
  {
    "topic": 2,
    "title": "Listas simples II",
    "context": "Un recorrido usa dos apuntadores que avanzan a velocidades distintas.",
    "code": "Nodo e{11,nullptr}, d{8,&e}, c{6,&d}, b{4,&c}, a{2,&b};\nNodo* lento = &a;\nNodo* rapido = &a;\nwhile (rapido && rapido->sig) {\n    lento = lento->sig;\n    rapido = rapido->sig->sig;\n}\ncout << lento->valor;",
    "q": "¿Qué valor se imprime?",
    "opts": [
      "4",
      "6",
      "11",
      "8"
    ],
    "a": 1,
    "why": "Después de dos vueltas lento llega a c y rapido a e."
  },
  {
    "topic": 2,
    "title": "Listas simples II",
    "context": "Un recorrido usa dos apuntadores que avanzan a velocidades distintas.",
    "code": "Nodo e{11,nullptr}, d{8,&e}, c{6,&d}, b{4,&c}, a{2,&b};\nNodo* lento = &a;\nNodo* rapido = &a;\nwhile (rapido && rapido->sig) {\n    lento = lento->sig;\n    rapido = rapido->sig->sig;\n}\ncout << lento->valor;",
    "q": "Si d.sig pasa a ser nullptr antes del ciclo, ¿dónde termina lento?",
    "opts": [
      "En c",
      "En d",
      "En b",
      "En nullptr"
    ],
    "a": 0,
    "why": "Con cuatro nodos rápido sale de la lista en la segunda vuelta. Lento queda en el segundo de los dos nodos centrales."
  },
  {
    "topic": 2,
    "title": "Listas simples III",
    "context": "Se invierten los enlaces de tres nodos.",
    "code": "Nodo c{7,nullptr}, b{4,&c}, a{1,&b};\nNodo* actual = &a;\nNodo* previo = nullptr;\nwhile (actual) {\n    Nodo* resto = actual->sig;\n    actual->sig = previo;\n    previo = actual;\n    actual = resto;\n}\ncout << previo->valor << ' ' << previo->sig->valor;",
    "q": "¿Qué imprime?",
    "opts": [
      "4 7",
      "1 4",
      "7 1",
      "7 4"
    ],
    "a": 3,
    "why": "La cadena final comienza en c y continúa por b y a.",
    "imagen": {
      "archivo": "lista-simple",
      "pie": "Antes de invertir los enlaces",
      "alt": "actual apunta a a. La cadena inicial es a(1), b(4), c(7) y termina en nullptr."
    }
  },
  {
    "topic": 2,
    "title": "Listas simples III",
    "context": "Se invierten los enlaces de tres nodos.",
    "code": "Nodo c{7,nullptr}, b{4,&c}, a{1,&b};\nNodo* actual = &a;\nNodo* previo = nullptr;\nwhile (actual) {\n    Nodo* resto = actual->sig;\n    actual->sig = previo;\n    previo = actual;\n    actual = resto;\n}\ncout << previo->valor << ' ' << previo->sig->valor;",
    "q": "¿Por qué se guarda resto antes de cambiar actual->sig?",
    "opts": [
      "Para reservar otro nodo",
      "Para liberar el nodo actual",
      "Para avanzar dos nodos",
      "Para conservar el acceso al tramo pendiente"
    ],
    "a": 3,
    "why": "Tras invertir el enlace, actual->sig conduce hacia la parte ya procesada."
  },
  {
    "topic": 2,
    "title": "Listas ordenadas",
    "context": "Se inserta x en una cadena ya ordenada.",
    "code": "Nodo c{10,nullptr}, b{6,&c}, a{3,&b}, x{7,nullptr};\nNodo* p = &a;\nwhile (p->sig && p->sig->valor < x.valor)\n    p = p->sig;\nx.sig = p->sig;\np->sig = &x;\ncout << p->valor << ' ' << x.sig->valor;",
    "q": "¿Qué imprime?",
    "opts": [
      "6 7",
      "6 10",
      "3 6",
      "7 10"
    ],
    "a": 1,
    "why": "p se detiene antes de 10. El nuevo nodo queda entre 6 y 10."
  },
  {
    "topic": 2,
    "title": "Listas ordenadas",
    "context": "Se inserta x en una cadena ya ordenada.",
    "code": "Nodo c{10,nullptr}, b{6,&c}, a{3,&b}, x{7,nullptr};\nNodo* p = &a;\nwhile (p->sig && p->sig->valor < x.valor)\n    p = p->sig;\nx.sig = p->sig;\np->sig = &x;\ncout << p->valor << ' ' << x.sig->valor;",
    "q": "¿Para cuál valor de x fallaría el orden con este mismo código?",
    "opts": [
      "8",
      "1",
      "5",
      "12"
    ],
    "a": 1,
    "why": "El algoritmo inserta después de p. Le falta manejar un nuevo mínimo antes de la cabeza."
  },
  {
    "topic": 2,
    "title": "Listas dobles",
    "context": "Cada nodo D tiene los campos valor, ant y sig, en ese orden.",
    "code": "D a{2,nullptr,nullptr}, b{5,&a,nullptr}, c{8,&b,nullptr};\na.sig = &b;\nb.sig = &c;\na.sig = b.sig;\n// Completar el enlace inverso aquí.\ncout << c.ant->valor;",
    "q": "¿Qué imprime tal como está escrito?",
    "opts": [
      "5",
      "2",
      "Acceso fuera del arreglo",
      "8"
    ],
    "a": 0,
    "why": "El enlace hacia delante omite b, pero c.ant todavía apunta a b.",
    "imagen": {
      "archivo": "lista-doble",
      "pie": "Antes de modificar a.sig",
      "alt": "La lista inicial conecta a(2), b(5) y c(8) en ambos sentidos."
    }
  },
  {
    "topic": 2,
    "title": "Listas dobles",
    "context": "Cada nodo D tiene los campos valor, ant y sig, en ese orden.",
    "code": "D a{2,nullptr,nullptr}, b{5,&a,nullptr}, c{8,&b,nullptr};\na.sig = &b;\nb.sig = &c;\na.sig = b.sig;\n// Completar el enlace inverso aquí.\ncout << c.ant->valor;",
    "q": "¿Qué línea completa la extracción lógica de b entre a y c?",
    "opts": [
      "c.ant = &a;",
      "b.ant = &c;",
      "c.sig = &a;",
      "a.ant = &c;"
    ],
    "a": 0,
    "why": "El sucesor de b debe apuntar hacia atrás al predecesor de b.",
    "imagen": {
      "archivo": "lista-doble",
      "pie": "Antes de modificar a.sig",
      "alt": "La lista inicial conecta a(2), b(5) y c(8) en ambos sentidos."
    }
  },
  {
    "topic": 2,
    "title": "Listas circulares",
    "context": "Todos los enlaces del círculo son válidos.",
    "code": "Nodo c{9,nullptr}, b{5,&c}, a{2,&b};\nc.sig = &a;\nNodo* p = &b;\ndo {\n    cout << p->valor << ' ';\n    p = p->sig;\n} while (p != &b);",
    "q": "¿En qué orden se imprimen los valores?",
    "opts": [
      "5 2 9",
      "5 9 2 5",
      "2 5 9",
      "5 9 2"
    ],
    "a": 3,
    "why": "El recorrido comienza en b y se detiene al regresar a b."
  },
  {
    "topic": 2,
    "title": "Listas circulares",
    "context": "Todos los enlaces del círculo son válidos.",
    "code": "Nodo c{9,nullptr}, b{5,&c}, a{2,&b};\nc.sig = &a;\nNodo* p = &b;\ndo {\n    cout << p->valor << ' ';\n    p = p->sig;\n} while (p != &b);",
    "q": "Si se cambia la condición por p != nullptr, ¿qué ocurre?",
    "opts": [
      "Se imprimen dos vueltas",
      "Se detiene en c",
      "Se repite el recorrido indefinidamente",
      "Se omite el primer nodo"
    ],
    "a": 2,
    "why": "Ningún enlace del círculo apunta a nullptr."
  },
  {
    "topic": 3,
    "title": "Pila con arreglo",
    "context": "tope guarda el índice del último elemento ocupado.",
    "code": "int datos[3]{};\nint tope = -1;\nauto poner = [&](int x) {\n    if (tope + 1 == 3) return false;\n    datos[++tope] = x;\n    return true;\n};\nponer(6); poner(2); poner(8);\ncout << poner(4) << ' ' << datos[tope];",
    "q": "¿Qué imprime?",
    "opts": [
      "0 8",
      "1 4",
      "1 8",
      "0 4"
    ],
    "a": 0,
    "why": "El cuarto intento falla antes de tocar el índice. El último elemento sigue siendo 8."
  },
  {
    "topic": 3,
    "title": "Pila con arreglo",
    "context": "tope guarda el índice del último elemento ocupado.",
    "code": "int datos[3]{};\nint tope = -1;\nauto poner = [&](int x) {\n    if (tope + 1 == 3) return false;\n    datos[++tope] = x;\n    return true;\n};\nponer(6); poner(2); poner(8);\ncout << poner(4) << ' ' << datos[tope];",
    "q": "Si se cambia ++tope por tope++ en el subíndice, ¿qué falla primero?",
    "opts": [
      "Se rechaza el tercer valor",
      "Solo se invierte el orden",
      "La pila admite cuatro valores",
      "La primera escritura usa el índice -1"
    ],
    "a": 3,
    "why": "El posincremento entrega el valor anterior como índice."
  },
  {
    "topic": 3,
    "title": "Pila con lista ligada",
    "context": "La cabeza de la cadena representa el tope.",
    "code": "Nodo* top = new Nodo{3, nullptr};\ntop = new Nodo{8, top};\nNodo* sale = top;\nint x = sale->valor;\ntop = sale->sig;\ndelete sale;\ncout << x << ' ' << top->valor;\ndelete top;",
    "q": "¿Qué imprime?",
    "opts": [
      "8 8",
      "3 8",
      "3 3",
      "8 3"
    ],
    "a": 3,
    "why": "Se guarda el 8 antes de liberar su nodo y el tope vuelve al nodo con 3."
  },
  {
    "topic": 3,
    "title": "Pila con lista ligada",
    "context": "La cabeza de la cadena representa el tope.",
    "code": "Nodo* top = new Nodo{3, nullptr};\ntop = new Nodo{8, top};\nNodo* sale = top;\nint x = sale->valor;\ntop = sale->sig;\ndelete sale;\ncout << x << ' ' << top->valor;\ndelete top;",
    "q": "Si delete sale se mueve justo antes de top = sale->sig, ¿qué ocurre?",
    "opts": [
      "Se lee un nodo cuya vida terminó",
      "Se libera el nodo con 3",
      "El compilador siempre rechaza el programa",
      "La pila se vacía correctamente"
    ],
    "a": 0,
    "why": "Leer sig mediante sale después de delete tiene comportamiento indefinido."
  },
  {
    "topic": 3,
    "title": "Fila circular con arreglo",
    "context": "fin indica la próxima celda de inserción. Hay tres elementos activos al inicio.",
    "code": "int a[4] = {4, 7, 9, 0};\nint frente = 0, fin = 3, usados = 3;\nfrente = (frente + 1) % 4; --usados;\nfor (int x : {6, 8}) {\n    a[fin] = x;\n    fin = (fin + 1) % 4;\n    ++usados;\n}\ncout << a[frente] << ' ' << a[0];",
    "q": "¿Qué imprime?",
    "opts": [
      "8 7",
      "7 6",
      "7 8",
      "4 8"
    ],
    "a": 2,
    "why": "Sale 4. El 6 entra en la celda 3 y el 8 en la celda 0.",
    "imagen": {
      "archivo": "fila-circular",
      "pie": "Índices antes de la primera extracción",
      "alt": "Los índices 0, 1 y 2 contienen 4, 7 y 9. Frente está en 0 y fin en 3, una celda libre. Después de 3 sigue 0."
    }
  },
  {
    "topic": 3,
    "title": "Fila circular con arreglo",
    "context": "fin indica la próxima celda de inserción. Hay tres elementos activos al inicio.",
    "code": "int a[4] = {4, 7, 9, 0};\nint frente = 0, fin = 3, usados = 3;\nfrente = (frente + 1) % 4; --usados;\nfor (int x : {6, 8}) {\n    a[fin] = x;\n    fin = (fin + 1) % 4;\n    ++usados;\n}\ncout << a[frente] << ' ' << a[0];",
    "q": "¿Cómo distingues que ahora está llena si frente == fin?",
    "opts": [
      "fin == 3",
      "usados == 4",
      "frente == 0",
      "a[fin] == 0"
    ],
    "a": 1,
    "why": "Tras una salida y dos entradas hay cuatro elementos. Los índices coinciden también cuando la fila está vacía."
  },
  {
    "topic": 3,
    "title": "Fila con lista ligada",
    "context": "Se extrae el único nodo y se revisa la representación de la fila.",
    "code": "Nodo* frente = new Nodo{5, nullptr};\nNodo* fin = frente;\nNodo* sale = frente;\nfrente = frente->sig;\nif (!frente) fin = nullptr;\ndelete sale;\ncout << (frente == nullptr) << ' ' << (fin == nullptr);",
    "q": "¿Qué imprime?",
    "opts": [
      "0 0",
      "1 0",
      "1 1",
      "0 1"
    ],
    "a": 2,
    "why": "La fila vacía queda representada por dos apuntadores nulos."
  },
  {
    "topic": 3,
    "title": "Fila con lista ligada",
    "context": "Se extrae el único nodo y se revisa la representación de la fila.",
    "code": "Nodo* frente = new Nodo{5, nullptr};\nNodo* fin = frente;\nNodo* sale = frente;\nfrente = frente->sig;\nif (!frente) fin = nullptr;\ndelete sale;\ncout << (frente == nullptr) << ' ' << (fin == nullptr);",
    "q": "¿Qué problema aparece si se elimina la línea if?",
    "opts": [
      "frente conserva el 5",
      "El nodo nunca se libera",
      "Se crea un ciclo",
      "fin queda colgando tras delete"
    ],
    "a": 3,
    "why": "La dirección guardada en fin deja de identificar un objeto vivo."
  },
  {
    "topic": 3,
    "title": "Fila de prioridad",
    "context": "Se usa el comparador predeterminado de priority_queue<int>.",
    "code": "priority_queue<int> q;\nfor (int x : {5, 9, 2, 9}) q.push(x);\nq.pop();\ncout << q.top() << ' ';\nq.pop();\ncout << q.top();",
    "q": "¿Qué imprime?",
    "opts": [
      "2 5",
      "9 5",
      "9 9",
      "5 2"
    ],
    "a": 1,
    "why": "Había dos nueves. Al quitar ambos, el siguiente máximo es 5."
  },
  {
    "topic": 3,
    "title": "Fila de prioridad",
    "context": "Se usa el comparador predeterminado de priority_queue<int>.",
    "code": "priority_queue<int> q;\nfor (int x : {5, 9, 2, 9}) q.push(x);\nq.pop();\ncout << q.top() << ' ';\nq.pop();\ncout << q.top();",
    "q": "Con greater<int> como comparador, ¿qué imprimiría la misma secuencia?",
    "opts": [
      "2 5",
      "5 2",
      "5 9",
      "9 5"
    ],
    "a": 2,
    "why": "En una fila de mínimos sale primero el 2 y después el 5."
  },
  {
    "topic": 3,
    "title": "Fila de doble extremo",
    "context": "Dibuja ambos extremos del deque.",
    "code": "deque<int> d{2, 6};\nd.push_front(8);\nd.push_back(d.front() - d.back());\nd.pop_front();\ncout << d.front() << ' ' << d.back();",
    "q": "¿Qué imprime?",
    "opts": [
      "2 2",
      "6 2",
      "2 6",
      "8 2"
    ],
    "a": 0,
    "why": "Se añade 8 - 6 al fondo y luego se retira el 8 del frente."
  },
  {
    "topic": 3,
    "title": "Fila de doble extremo",
    "context": "Dibuja ambos extremos del deque.",
    "code": "deque<int> d{2, 6};\nd.push_front(8);\nd.push_back(d.front() - d.back());\nd.pop_front();\ncout << d.front() << ' ' << d.back();",
    "q": "¿Qué secuencia conserva únicamente el elemento central del estado final?",
    "opts": [
      "d.pop_back(); d.pop_back();",
      "d.pop_front(); d.pop_back();",
      "d.pop_front(); d.pop_front();",
      "d.clear();"
    ],
    "a": 1,
    "why": "El estado es [2,6,2]. Para conservar el 6 hay que retirar un elemento de cada extremo."
  },
  {
    "topic": 3,
    "title": "Fila implementada con dos pilas",
    "context": "entrada recibe elementos nuevos y salida atiende las extracciones.",
    "code": "stack<int> entrada, salida;\nauto sacar = [&]() {\n    if (salida.empty())\n        while (!entrada.empty()) {\n            salida.push(entrada.top()); entrada.pop();\n        }\n    int x = salida.top(); salida.pop();\n    return x;\n};\nentrada.push(4); entrada.push(7);\ncout << sacar() << ' ';\nentrada.push(9);\ncout << sacar();",
    "q": "¿Qué imprime?",
    "opts": [
      "4 9",
      "7 4",
      "4 7",
      "7 9"
    ],
    "a": 2,
    "why": "El primer traslado invierte [4,7]. Al llegar el 9, todavía queda 7 en salida."
  },
  {
    "topic": 3,
    "title": "Fila implementada con dos pilas",
    "context": "entrada recibe elementos nuevos y salida atiende las extracciones.",
    "code": "stack<int> entrada, salida;\nauto sacar = [&]() {\n    if (salida.empty())\n        while (!entrada.empty()) {\n            salida.push(entrada.top()); entrada.pop();\n        }\n    int x = salida.top(); salida.pop();\n    return x;\n};\nentrada.push(4); entrada.push(7);\ncout << sacar() << ' ';\nentrada.push(9);\ncout << sacar();",
    "q": "En una secuencia de n inserciones y n extracciones válidas, ¿cuántas veces como máximo se traslada cada elemento entre pilas?",
    "opts": [
      "n",
      "Dos",
      "n - 1",
      "Una"
    ],
    "a": 3,
    "why": "Cada valor viaja de entrada a salida una vez y después se extrae. El costo amortizado por operación es Θ(1)."
  },
  {
    "topic": 3,
    "title": "Pila implementada con una fila",
    "context": "Cada inserción rota los elementos anteriores.",
    "code": "queue<int> q;\nauto poner = [&](int x) {\n    int n = static_cast<int>(q.size());\n    q.push(x);\n    while (n-- > 0) {\n        int y = q.front(); q.pop(); q.push(y);\n    }\n};\nponer(3); poner(8); poner(5);\nq.pop();\ncout << q.front();",
    "q": "¿Qué elemento queda al frente?",
    "opts": [
      "5",
      "3",
      "Ninguno",
      "8"
    ],
    "a": 3,
    "why": "Después de las inserciones la fila es [5,8,3]. Se retira el 5."
  },
  {
    "topic": 3,
    "title": "Pila implementada con una fila",
    "context": "Cada inserción rota los elementos anteriores.",
    "code": "queue<int> q;\nauto poner = [&](int x) {\n    int n = static_cast<int>(q.size());\n    q.push(x);\n    while (n-- > 0) {\n        int y = q.front(); q.pop(); q.push(y);\n    }\n};\nponer(3); poner(8); poner(5);\nq.pop();\ncout << q.front();",
    "q": "Con k elementos previos, ¿cuánto cuesta poner(x)?",
    "opts": [
      "Θ(1) para cualquier k",
      "Θ(k + 1)",
      "Θ((k + 1)²)",
      "Θ(log(k + 1))"
    ],
    "a": 1,
    "why": "La inserción añade un elemento y rota exactamente los k anteriores."
  },
  {
    "topic": 1,
    "title": "Recursión y plantillas",
    "context": "La función se define fuera de main. La llamada aparece dentro de main.",
    "code": "template<class T>\nT f(T x) {\n    if (x <= 1) return x;\n    return x + f(x / 2);\n}\n// En main\ncout << f(9);",
    "q": "¿Qué imprime?",
    "opts": [
      "15",
      "16",
      "17",
      "45"
    ],
    "a": 1,
    "why": "T se deduce como int. Las llamadas suman 9 + 4 + 2 + 1."
  },
  {
    "topic": 1,
    "title": "Recursión y plantillas",
    "context": "La función se define fuera de main. La llamada aparece dentro de main.",
    "code": "template<class T>\nT f(T x) {\n    if (x <= 1) return x;\n    return x + f(x / 2);\n}\n// En main\ncout << f(9);",
    "q": "Para un entero positivo n, ¿qué recurrencia describe el tiempo?",
    "opts": [
      "T(n) = 2T(n/2) + Θ(1)",
      "T(n) = T(n-1) + Θ(1)",
      "T(n) = T(⌊n/2⌋) + Θ(1)",
      "T(n) = T(n/2) + Θ(n)"
    ],
    "a": 2,
    "why": "Hay una llamada con la mitad del argumento y trabajo local constante. El tiempo y la profundidad son Θ(log n) para n creciente."
  },
  {
    "topic": 1,
    "title": "Análisis de ciclos",
    "context": "Supón n positivo y suficientemente pequeño para evitar desbordamientos.",
    "code": "int cuenta = 0;\nfor (int i = 1; i <= n; i *= 2)\n    for (int j = 0; j < i; ++j)\n        ++cuenta;\ncout << cuenta;",
    "q": "¿Qué imprime cuando n vale 10?",
    "opts": [
      "40",
      "10",
      "16",
      "15"
    ],
    "a": 3,
    "why": "El ciclo interno suma 1 + 2 + 4 + 8."
  },
  {
    "topic": 1,
    "title": "Análisis de ciclos",
    "context": "Supón n positivo y suficientemente pequeño para evitar desbordamientos.",
    "code": "int cuenta = 0;\nfor (int i = 1; i <= n; i *= 2)\n    for (int j = 0; j < i; ++j)\n        ++cuenta;\ncout << cuenta;",
    "q": "¿Cuál es el orden ajustado del tiempo total?",
    "opts": [
      "Θ(n log n)",
      "Θ(log n)",
      "Θ(n)",
      "Θ(n²)"
    ],
    "a": 2,
    "why": "La suma geométrica queda entre n y 2n para n positivo. El ciclo interno cambia de longitud."
  },
  {
    "topic": 1,
    "title": "Búsqueda secuencial y binaria",
    "context": "El arreglo está ordenado y hay valores repetidos.",
    "code": "int a[] = {2, 4, 4, 4, 8, 12};\nint izq = 0, der = 6;\nwhile (izq < der) {\n    int m = izq + (der - izq) / 2;\n    if (a[m] < 4) izq = m + 1;\n    else der = m;\n}\ncout << izq;",
    "q": "¿Qué índice imprime?",
    "opts": [
      "4",
      "3",
      "1",
      "2"
    ],
    "a": 2,
    "why": "Los medios visitados son 3, 1 y 0. Se conserva la primera posición cuyo valor es al menos 4."
  },
  {
    "topic": 1,
    "title": "Búsqueda secuencial y binaria",
    "context": "El arreglo está ordenado y hay valores repetidos.",
    "code": "int a[] = {2, 4, 4, 4, 8, 12};\nint izq = 0, der = 6;\nwhile (izq < der) {\n    int m = izq + (der - izq) / 2;\n    if (a[m] < 4) izq = m + 1;\n    else der = m;\n}\ncout << izq;",
    "q": "Si se busca 12 secuencialmente desde el índice 0, ¿cuántos elementos se comparan?",
    "opts": [
      "6",
      "5",
      "2",
      "3"
    ],
    "a": 0,
    "why": "El 12 aparece en la sexta posición. Una búsqueda lineal revisa cada elemento anterior."
  },
  {
    "topic": 1,
    "title": "Bubble Sort y Selection Sort",
    "context": "El fragmento hace una sola pasada ascendente.",
    "code": "int a[] = {6, 3, 5, 1};\nfor (int j = 0; j < 3; ++j)\n    if (a[j] > a[j+1]) swap(a[j], a[j+1]);",
    "q": "¿Cómo queda a?",
    "opts": [
      "[1,3,5,6]",
      "[3,5,1,6]",
      "[1,6,3,5]",
      "[3,6,1,5]"
    ],
    "a": 1,
    "why": "El 6 intercambia lugar con 3, después con 5 y finalmente con 1."
  },
  {
    "topic": 1,
    "title": "Bubble Sort y Selection Sort",
    "context": "El fragmento hace una sola pasada ascendente.",
    "code": "int a[] = {6, 3, 5, 1};\nfor (int j = 0; j < 3; ++j)\n    if (a[j] > a[j+1]) swap(a[j], a[j+1]);",
    "q": "Desde el arreglo original, ¿qué dejaría una pasada de Selection Sort que intercambia el mínimo con a[0]?",
    "opts": [
      "[1,3,5,6]",
      "[3,5,1,6]",
      "[3,6,5,1]",
      "[1,6,3,5]"
    ],
    "a": 0,
    "why": "El mínimo es 1 y ocupa la última posición. Solo se intercambian los extremos."
  },
  {
    "topic": 1,
    "title": "Insertion Sort y Shell Sort",
    "context": "Se ejecuta una pasada de Shell Sort con salto 2.",
    "code": "int a[] = {8, 6, 3, 1};\nint salto = 2;\nfor (int i = salto; i < 4; ++i) {\n    int x = a[i], j = i;\n    while (j >= salto && a[j-salto] > x) {\n        a[j] = a[j-salto]; j -= salto;\n    }\n    a[j] = x;\n}",
    "q": "¿Cómo queda a?",
    "opts": [
      "[6,8,1,3]",
      "[3,1,8,6]",
      "[1,3,6,8]",
      "[3,6,8,1]"
    ],
    "a": 1,
    "why": "Los pares de índices (0,2) y (1,3) se ordenan por separado."
  },
  {
    "topic": 1,
    "title": "Insertion Sort y Shell Sort",
    "context": "Se ejecuta una pasada de Shell Sort con salto 2.",
    "code": "int a[] = {8, 6, 3, 1};\nint salto = 2;\nfor (int i = salto; i < 4; ++i) {\n    int x = a[i], j = i;\n    while (j >= salto && a[j-salto] > x) {\n        a[j] = a[j-salto]; j -= salto;\n    }\n    a[j] = x;\n}",
    "q": "Si usas salto 1 desde el principio, ¿qué algoritmo ejecuta este ciclo?",
    "opts": [
      "Merge Sort",
      "Quick Sort",
      "Insertion Sort",
      "Selection Sort"
    ],
    "a": 2,
    "why": "Se inserta cada valor en un prefijo ordenado desplazando vecinos mayores."
  },
  {
    "topic": 1,
    "title": "Merge Sort",
    "context": "Este paso mezcla dos mitades ordenadas y cuenta ciertas comparaciones.",
    "code": "int a[] = {3, 7, 9}, b[] = {2, 8};\nint i = 0, j = 0, c = 0;\nwhile (i < 3 && j < 2) {\n    ++c;\n    if (a[i] <= b[j]) cout << a[i++] << ' ';\n    else cout << b[j++] << ' ';\n}\ncout << \"/ \" << c;",
    "q": "¿Qué imprime exactamente este fragmento?",
    "opts": [
      "2 8 / 2",
      "2 3 7 8 / 4",
      "3 7 9 / 3",
      "2 3 7 8 9 / 5"
    ],
    "a": 1,
    "why": "Al extraer el 8 se agota b. El 9 no se imprime porque falta copiar el remanente."
  },
  {
    "topic": 1,
    "title": "Merge Sort",
    "context": "Este paso mezcla dos mitades ordenadas y cuenta ciertas comparaciones.",
    "code": "int a[] = {3, 7, 9}, b[] = {2, 8};\nint i = 0, j = 0, c = 0;\nwhile (i < 3 && j < 2) {\n    ++c;\n    if (a[i] <= b[j]) cout << a[i++] << ' ';\n    else cout << b[j++] << ' ';\n}\ncout << \"/ \" << c;",
    "q": "Al usar una mezcla lineal y dos mitades por llamada, ¿qué tiempo tiene Merge Sort?",
    "opts": [
      "Θ(n²)",
      "Θ(n)",
      "Θ(n log n)",
      "Θ(log n)"
    ],
    "a": 2,
    "why": "Cada nivel mezcla Θ(n) elementos en total y hay Θ(log n) niveles."
  },
  {
    "topic": 1,
    "title": "Quick Sort",
    "context": "La partición usa el último elemento como pivote.",
    "code": "int a[] = {7, 2, 6, 3, 5};\nint i = 0;\nfor (int j = 0; j < 4; ++j)\n    if (a[j] < a[4]) { swap(a[i], a[j]); ++i; }\nswap(a[i], a[4]);",
    "q": "¿Cómo queda el arreglo tras la partición?",
    "opts": [
      "[2,3,5,7,6]",
      "[3,2,5,6,7]",
      "[2,3,5,6,7]",
      "[7,2,6,3,5]"
    ],
    "a": 0,
    "why": "2 y 3 pasan al prefijo. El intercambio final coloca 5 en el índice 2."
  },
  {
    "topic": 1,
    "title": "Quick Sort",
    "context": "La partición usa el último elemento como pivote.",
    "code": "int a[] = {7, 2, 6, 3, 5};\nint i = 0;\nfor (int j = 0; j < 4; ++j)\n    if (a[j] < a[4]) { swap(a[i], a[j]); ++i; }\nswap(a[i], a[4]);",
    "q": "Si siempre se usa el último pivote en entradas crecientes de valores distintos, ¿qué tiempo tiene el ordenamiento completo?",
    "opts": [
      "Θ(n²)",
      "Θ(log n)",
      "Θ(n log n)",
      "Θ(n)"
    ],
    "a": 0,
    "why": "Cada partición deja un tramo de longitud n-1 y otro vacío."
  },
  {
    "topic": 2,
    "title": "Listas autoorganizables",
    "context": "Como ampliación, una búsqueda exitosa mueve el elemento al frente.",
    "code": "list<int> l{4, 7, 9, 2};\nauto it = find(l.begin(), l.end(), 9);\nl.splice(l.begin(), l, it);\nfor (int x : l) cout << x << ' ';",
    "q": "¿Qué orden imprime?",
    "opts": [
      "9 7 4 2",
      "4 9 7 2",
      "4 7 2 9",
      "9 4 7 2"
    ],
    "a": 3,
    "why": "splice mueve el nodo encontrado al inicio y mantiene el orden relativo de los demás."
  },
  {
    "topic": 2,
    "title": "Listas autoorganizables",
    "context": "Como ampliación, una búsqueda exitosa mueve el elemento al frente.",
    "code": "list<int> l{4, 7, 9, 2};\nauto it = find(l.begin(), l.end(), 9);\nl.splice(l.begin(), l, it);\nfor (int x : l) cout << x << ' ';",
    "q": "¿Cuántas comparaciones de igualdad hace una búsqueda secuencial inmediata del 9 desde el inicio?",
    "opts": [
      "4",
      "2",
      "3",
      "1"
    ],
    "a": 3,
    "why": "La reorganización deja el 9 en el primer nodo."
  },
  {
    "topic": 4,
    "title": "Árbol binario de búsqueda",
    "context": "Árbol inicial con raíz 8, hijos 3 y 12. El 3 tiene hijos 1 y 6. El 12 tiene hijo izquierdo 10. Los demás enlaces son nulos.",
    "code": "Arbol* p = raiz;\nwhile (p && p->v != 6) {\n    cout << p->v << ' ';\n    p = (6 < p->v) ? p->izq : p->der;\n}",
    "q": "¿Qué valores imprime la búsqueda?",
    "opts": [
      "8 3",
      "1 3 6",
      "8 12",
      "8 3 6"
    ],
    "a": 0,
    "why": "La condición detiene el ciclo en el nodo 6 antes de imprimirlo.",
    "imagen": {
      "archivo": "bst",
      "pie": "Árbol inicial",
      "alt": "Raíz 8. Sus hijos son 3 y 12. El 3 tiene hijos 1 y 6. El 12 tiene hijo izquierdo 10."
    }
  },
  {
    "topic": 4,
    "title": "Árbol binario de búsqueda",
    "context": "Árbol inicial con raíz 8, hijos 3 y 12. El 3 tiene hijos 1 y 6. El 12 tiene hijo izquierdo 10. Los demás enlaces son nulos.",
    "code": "Arbol* p = raiz;\nwhile (p && p->v != 6) {\n    cout << p->v << ' ';\n    p = (6 < p->v) ? p->izq : p->der;\n}",
    "q": "Si borras el 8 y lo reemplazas por su sucesor inorden, ¿qué valor queda en la raíz?",
    "opts": [
      "12",
      "10",
      "3",
      "6"
    ],
    "a": 1,
    "why": "El sucesor es el menor valor del subárbol derecho. Se llega bajando de 12 a 10.",
    "imagen": {
      "archivo": "bst",
      "pie": "Árbol inicial",
      "alt": "Raíz 8. Sus hijos son 3 y 12. El 3 tiene hijos 1 y 6. El 12 tiene hijo izquierdo 10."
    }
  },
  {
    "topic": 4,
    "title": "Árbol binario de búsqueda",
    "context": "Árbol inicial con raíz 8, hijos 3 y 12. El 3 tiene hijos 1 y 6. El 12 tiene hijo izquierdo 10. Los demás enlaces son nulos.",
    "code": "Arbol* p = raiz;\nwhile (p && p->v != 6) {\n    cout << p->v << ' ';\n    p = (6 < p->v) ? p->izq : p->der;\n}",
    "q": "Si insertas 7 en el árbol original, ¿dónde queda?",
    "opts": [
      "Hijo izquierdo de 8",
      "Hijo derecho de 6",
      "Hijo derecho de 3",
      "Hijo izquierdo de 6"
    ],
    "a": 1,
    "why": "La ruta de inserción es 8, 3, 6 y luego el enlace derecho vacío.",
    "imagen": {
      "archivo": "bst",
      "pie": "Árbol inicial",
      "alt": "Raíz 8. Sus hijos son 3 y 12. El 3 tiene hijos 1 y 6. El 12 tiene hijo izquierdo 10."
    }
  },
  {
    "topic": 4,
    "title": "Árboles AVL y recorridos",
    "context": "Inserta en un AVL inicialmente vacío. insertarAVL aplica las rotaciones estándar. El recorrido se define fuera de main.",
    "code": "void visita(Arbol* p) {\n    if (!p) return;\n    visita(p->izq);\n    cout << p->v << ' ';\n    visita(p->der);\n}\n// En main\nfor (int x : {30, 10, 20}) insertarAVL(raiz, x);\nvisita(raiz);",
    "q": "¿Qué corrige el desequilibrio tras insertar 20?",
    "opts": [
      "Solo derecha en 30",
      "Rotación izquierda en 10 y derecha en 30",
      "Derecha en 10 e izquierda en 30",
      "Solo izquierda en 30"
    ],
    "a": 1,
    "why": "El nuevo nodo entra por la rama izquierda y luego derecha. La doble rotación eleva 20 a la raíz."
  },
  {
    "topic": 4,
    "title": "Árboles AVL y recorridos",
    "context": "Inserta en un AVL inicialmente vacío. insertarAVL aplica las rotaciones estándar. El recorrido se define fuera de main.",
    "code": "void visita(Arbol* p) {\n    if (!p) return;\n    visita(p->izq);\n    cout << p->v << ' ';\n    visita(p->der);\n}\n// En main\nfor (int x : {30, 10, 20}) insertarAVL(raiz, x);\nvisita(raiz);",
    "q": "¿Qué imprime visita?",
    "opts": [
      "10 30 20",
      "20 10 30",
      "30 20 10",
      "10 20 30"
    ],
    "a": 3,
    "why": "Es un recorrido inorden. Visita el hijo izquierdo, la raíz y el hijo derecho."
  },
  {
    "topic": 5,
    "title": "Heaps binarios",
    "context": "El vector representa un max-heap indexado desde cero.",
    "code": "vector<int> h{18, 12, 15, 4, 7};\nh.push_back(17);\nint i = static_cast<int>(h.size()) - 1;\nwhile (i > 0 && h[(i-1)/2] < h[i]) {\n    swap(h[i], h[(i-1)/2]);\n    i = (i-1)/2;\n}",
    "q": "¿Cómo queda el vector?",
    "opts": [
      "[18,12,15,4,7,17]",
      "[18,12,17,4,7,15]",
      "[18,17,15,4,7,12]",
      "[17,12,18,4,7,15]"
    ],
    "a": 1,
    "why": "El índice 5 tiene padre 2, con valor 15. El 17 sube una vez y se detiene debajo de 18.",
    "imagen": {
      "archivo": "heap",
      "pie": "Max-heap antes de insertar 17",
      "alt": "Raíz 18, con hijos 12 y 15. Los hijos de 12 son 4 y 7."
    }
  },
  {
    "topic": 5,
    "title": "Heaps binarios",
    "context": "El vector representa un max-heap indexado desde cero.",
    "code": "vector<int> h{18, 12, 15, 4, 7};\nh.push_back(17);\nint i = static_cast<int>(h.size()) - 1;\nwhile (i > 0 && h[(i-1)/2] < h[i]) {\n    swap(h[i], h[(i-1)/2]);\n    i = (i-1)/2;\n}",
    "q": "Si se extrae el máximo y se restaura el heap, ¿cuál será la nueva raíz?",
    "opts": [
      "12",
      "15",
      "7",
      "17"
    ],
    "a": 3,
    "why": "Al desaparecer el 18, el mayor valor restante debe ocupar la raíz."
  },
  {
    "topic": 4,
    "title": "Árboles B",
    "context": "Ampliación. En un árbol B de grado mínimo 2 se divide una raíz llena antes de descender. Este fragmento elige un hijo después de la división.",
    "code": "vector<int> claves{12};\nint k = 16;\nint hijo = 0;\nwhile (hijo < static_cast<int>(claves.size())\n       && k > claves[hijo]) ++hijo;\ncout << hijo;",
    "q": "Si la raíz llena contenía [4,12,20], ¿qué clave sube en la división?",
    "opts": [
      "20",
      "16",
      "4",
      "12"
    ],
    "a": 3,
    "why": "La clave central separa un hijo con 4 y otro con 20."
  },
  {
    "topic": 4,
    "title": "Árboles B",
    "context": "Ampliación. En un árbol B de grado mínimo 2 se divide una raíz llena antes de descender. Este fragmento elige un hijo después de la división.",
    "code": "vector<int> claves{12};\nint k = 16;\nint hijo = 0;\nwhile (hijo < static_cast<int>(claves.size())\n       && k > claves[hijo]) ++hijo;\ncout << hijo;",
    "q": "¿Qué índice de hijo imprime el código para insertar 16?",
    "opts": [
      "0",
      "2",
      "1",
      "3"
    ],
    "a": 2,
    "why": "16 supera el separador 12. Se desciende al hijo derecho, de índice 1."
  },
  {
    "topic": 4,
    "title": "Tries y búsqueda por prefijo",
    "context": "Ampliación. El trie contiene solo «sol» y «son». Cada nodo tiene un mapa hijo y una bandera terminal. p empieza en la raíz.",
    "code": "for (char c : string(\"so\")) {\n    auto it = p->hijo.find(c);\n    if (it == p->hijo.end()) break;\n    p = it->second;\n}\ncout << p->terminal << ' ' << p->hijo.size();",
    "q": "¿Qué imprime?",
    "opts": [
      "1 0",
      "0 2",
      "1 2",
      "0 1"
    ],
    "a": 1,
    "why": "«so» es un prefijo compartido. Desde allí salen las letras l y n, pero ninguna palabra almacenada termina en ese nodo."
  },
  {
    "topic": 4,
    "title": "Tries y búsqueda por prefijo",
    "context": "Ampliación. El trie contiene solo «sol» y «son». Cada nodo tiene un mapa hijo y una bandera terminal. p empieza en la raíz.",
    "code": "for (char c : string(\"so\")) {\n    auto it = p->hijo.find(c);\n    if (it == p->hijo.end()) break;\n    p = it->second;\n}\ncout << p->terminal << ' ' << p->hijo.size();",
    "q": "¿Qué cambio basta para registrar también la palabra «so»?",
    "opts": [
      "Eliminar el hijo n",
      "Añadir un nodo o al final",
      "Marcar p->terminal como true",
      "Crear otra raíz"
    ],
    "a": 2,
    "why": "El camino de «so» ya existe. Solo falta marcar el fin de palabra."
  },
  {
    "topic": 6,
    "title": "Conjuntos y tablas de dispersión",
    "context": "La tabla usa sondeo lineal. El valor -1 marca una celda libre y las tres claves son distintas.",
    "code": "vector<int> t(7, -1);\nfor (int x : {12, 19, 26}) {\n    int i = x % 7;\n    while (t[i] != -1) i = (i + 1) % 7;\n    t[i] = x;\n}\ncout << t[0] << ' ' << t[6];",
    "q": "¿Qué imprime?",
    "opts": [
      "26 12",
      "26 19",
      "19 26",
      "12 19"
    ],
    "a": 1,
    "why": "Las tres claves empiezan en 5. Ocupan 5, 6 y finalmente 0 por el módulo."
  },
  {
    "topic": 6,
    "title": "Conjuntos y tablas de dispersión",
    "context": "La tabla usa sondeo lineal. El valor -1 marca una celda libre y las tres claves son distintas.",
    "code": "vector<int> t(7, -1);\nfor (int x : {12, 19, 26}) {\n    int i = x % 7;\n    while (t[i] != -1) i = (i + 1) % 7;\n    t[i] = x;\n}\ncout << t[0] << ' ' << t[6];",
    "q": "Si el contenedor debe ser un conjunto, ¿qué falta al insertar de nuevo 19?",
    "opts": [
      "Cambiar siempre la función hash",
      "Incrementar todos los índices",
      "Ordenar la tabla antes de insertar",
      "Detectar la clave existente durante el sondeo"
    ],
    "a": 3,
    "why": "El ciclo actual solo busca una celda libre. Admitiría otra copia de 19."
  },
  {
    "topic": 6,
    "title": "Conjuntos y tablas de dispersión",
    "context": "La tabla usa sondeo lineal. El valor -1 marca una celda libre y las tres claves son distintas.",
    "code": "vector<int> t(7, -1);\nfor (int x : {12, 19, 26}) {\n    int i = x % 7;\n    while (t[i] != -1) i = (i + 1) % 7;\n    t[i] = x;\n}\ncout << t[0] << ' ' << t[6];",
    "q": "Si borras 12 poniendo -1 en su celda, ¿qué falla en una búsqueda que se detiene en -1?",
    "opts": [
      "Se duplican las claves restantes",
      "Puede declarar ausente el 19",
      "El 26 cambia de posición",
      "La tabla deja de ser circular"
    ],
    "a": 1,
    "why": "La búsqueda de 19 empieza en 5. Una marca especial de borrado permitiría continuar hasta 6."
  },
  {
    "topic": 5,
    "title": "Grafos y recorridos",
    "context": "El grafo dirigido tiene listas de vecinos en el orden escrito. Se marca cada vértice al encolarlo.",
    "code": "vector<vector<int>> g{{2,1},{3},{4,3},{},{}};\nvector<bool> visto(5);\nqueue<int> q; q.push(0); visto[0] = true;\nwhile (!q.empty()) {\n    int u = q.front(); q.pop();\n    cout << u << ' ';\n    for (int v : g[u]) if (!visto[v]) {\n        visto[v] = true; q.push(v);\n    }\n}",
    "q": "¿Qué orden imprime BFS?",
    "opts": [
      "0 1 2 3 4",
      "0 2 4 3 1",
      "0 2 1 3 4",
      "0 2 1 4 3"
    ],
    "a": 3,
    "why": "El 0 encola 2 y 1. Al procesar 2 se encolan 4 y 3. El 1 encuentra a 3 ya marcado.",
    "imagen": {
      "archivo": "recorridos",
      "pie": "Grafo dirigido · sigue el orden de vecinos del código",
      "alt": "Desde 0 salen arcos hacia 2 y 1. Desde 2 salen hacia 4 y 3. Desde 1 sale uno hacia 3."
    }
  },
  {
    "topic": 5,
    "title": "Grafos y recorridos",
    "context": "El grafo dirigido tiene listas de vecinos en el orden escrito. Se marca cada vértice al encolarlo.",
    "code": "vector<vector<int>> g{{2,1},{3},{4,3},{},{}};\nvector<bool> visto(5);\nqueue<int> q; q.push(0); visto[0] = true;\nwhile (!q.empty()) {\n    int u = q.front(); q.pop();\n    cout << u << ' ';\n    for (int v : g[u]) if (!visto[v]) {\n        visto[v] = true; q.push(v);\n    }\n}",
    "q": "¿Qué imprimiría un DFS recursivo desde 0 que imprime al entrar y respeta las mismas listas?",
    "opts": [
      "0 1 3 2 4",
      "0 2 1 4 3",
      "0 2 4 3 1",
      "0 2 3 4 1"
    ],
    "a": 2,
    "why": "Desde 2 se exploran primero 4 y después 3. El recorrido vuelve a 0 antes de visitar 1.",
    "imagen": {
      "archivo": "recorridos",
      "pie": "Grafo dirigido · sigue el orden de vecinos del código",
      "alt": "Desde 0 salen arcos hacia 2 y 1. Desde 2 salen hacia 4 y 3. Desde 1 sale uno hacia 3."
    }
  },
  {
    "topic": 5,
    "title": "Grafos y recorridos",
    "context": "El grafo dirigido tiene listas de vecinos en el orden escrito. Se marca cada vértice al encolarlo.",
    "code": "vector<vector<int>> g{{2,1},{3},{4,3},{},{}};\nvector<bool> visto(5);\nqueue<int> q; q.push(0); visto[0] = true;\nwhile (!q.empty()) {\n    int u = q.front(); q.pop();\n    cout << u << ' ';\n    for (int v : g[u]) if (!visto[v]) {\n        visto[v] = true; q.push(v);\n    }\n}",
    "q": "Si escaneas una matriz completa para buscar los vecinos de cada uno de V vértices visitados, ¿cuál es el tiempo?",
    "opts": [
      "Θ(V)",
      "Θ(V²)",
      "Θ(1)",
      "Θ(log V)"
    ],
    "a": 1,
    "why": "Se examinan V columnas por cada una de las V filas, incluso si el grafo tiene pocas aristas."
  },
  {
    "topic": 5,
    "title": "Orden topológico y componentes",
    "context": "La lista de arcos de un grafo dirigido es (0,2), (1,2), (2,3). El fragmento es el paso central del algoritmo de Kahn. q y grado ya están inicializados.",
    "code": "while (!q.empty()) {\n    int u = q.front(); q.pop();\n    cout << u << ' ';\n    for (int v : g[u])\n        if (--grado[v] == 0) q.push(v);\n}",
    "q": "Si la fila inicial contiene 1 y luego 0, ¿qué imprime?",
    "opts": [
      "0 1 2 3",
      "1 0 2 3",
      "1 2 0 3",
      "1 0 3 2"
    ],
    "a": 1,
    "why": "2 necesita que salgan ambos predecesores. Después 2 libera a 3.",
    "imagen": {
      "archivo": "dependencias",
      "pie": "Arcos del grafo original",
      "alt": "Los vértices 0 y 1 apuntan al 2. El vértice 2 apunta al 3."
    }
  },
  {
    "topic": 5,
    "title": "Orden topológico y componentes",
    "context": "La lista de arcos de un grafo dirigido es (0,2), (1,2), (2,3). El fragmento es el paso central del algoritmo de Kahn. q y grado ya están inicializados.",
    "code": "while (!q.empty()) {\n    int u = q.front(); q.pop();\n    cout << u << ' ';\n    for (int v : g[u])\n        if (--grado[v] == 0) q.push(v);\n}",
    "q": "Si se agrega el arco (3,2) y se recalculan los grados, ¿qué vértices forman una componente fuertemente conectada de tamaño dos?",
    "opts": [
      "1 y 3",
      "0 y 1",
      "0 y 2",
      "2 y 3"
    ],
    "a": 3,
    "why": "2 y 3 pasan a alcanzarse en ambos sentidos. Kahn ya no puede emitir esos dos vértices.",
    "imagen": {
      "archivo": "dependencias",
      "pie": "Arcos del grafo original",
      "alt": "Los vértices 0 y 1 apuntan al 2. El vértice 2 apunta al 3."
    }
  },
  {
    "topic": 5,
    "title": "Grafos bipartitos y articulación",
    "context": "El grafo no dirigido es el camino 0–1–2–3. El código revisa una asignación de dos colores.",
    "code": "vector<pair<int,int>> arcos{{0,1},{1,2},{2,3}};\nvector<int> color{0,1,0,1};\nbool ok = true;\nfor (auto [u,v] : arcos)\n    if (color[u] == color[v]) ok = false;\ncout << ok;",
    "q": "¿Qué arista nueva haría que el fragmento imprimiera 0 y generaría un ciclo impar?",
    "opts": [
      "Otra copia de 0–1",
      "Otra copia de 2–3",
      "0–2",
      "0–3"
    ],
    "a": 2,
    "why": "0 y 2 comparten color. Al unirlos se forma el triángulo 0–1–2."
  },
  {
    "topic": 5,
    "title": "Grafos bipartitos y articulación",
    "context": "El grafo no dirigido es el camino 0–1–2–3. El código revisa una asignación de dos colores.",
    "code": "vector<pair<int,int>> arcos{{0,1},{1,2},{2,3}};\nvector<int> color{0,1,0,1};\nbool ok = true;\nfor (auto [u,v] : arcos)\n    if (color[u] == color[v]) ok = false;\ncout << ok;",
    "q": "¿Qué vértices son puntos de articulación en el camino original?",
    "opts": [
      "1 y 2",
      "0 y 3",
      "Los cuatro",
      "Solo 0"
    ],
    "a": 0,
    "why": "Quitar cualquiera de los dos interiores separa el camino en dos componentes. Quitar un extremo lo deja conectado."
  },
  {
    "topic": 5,
    "title": "Ciclos y clases de complejidad",
    "context": "El grafo es no dirigido, simple, conexo y tiene cuatro vértices. grado almacena los grados en orden de vértice.",
    "code": "vector<int> grado{2, 2, 2, 2};\nbool pares = all_of(grado.begin(), grado.end(),\n                    [](int d) { return d % 2 == 0; });\ncout << pares;",
    "q": "Bajo las hipótesis dadas, ¿qué propiedad certifica directamente la prueba de paridad?",
    "opts": [
      "Todos los vértices son articulaciones",
      "El grafo es dirigido y acíclico",
      "Existe un ciclo euleriano",
      "Todo grafo con grados pares es un árbol"
    ],
    "a": 2,
    "why": "En un grafo no dirigido conexo con aristas, los grados pares permiten un recorrido cerrado que usa cada arista una vez."
  },
  {
    "topic": 5,
    "title": "Ciclos y clases de complejidad",
    "context": "El grafo es no dirigido, simple, conexo y tiene cuatro vértices. grado almacena los grados en orden de vértice.",
    "code": "vector<int> grado{2, 2, 2, 2};\nbool pares = all_of(grado.begin(), grado.end(),\n                    [](int d) { return d % 2 == 0; });\ncout << pares;",
    "q": "En un grafo general, te dan una lista candidata a ciclo hamiltoniano. ¿Qué debes verificar?",
    "opts": [
      "Cada arista del grafo aparece una vez",
      "El primer vértice tiene grado cero",
      "Cada vértice aparece una vez y existen todas las aristas del ciclo, incluido el cierre",
      "Todos los grados son pares"
    ],
    "a": 2,
    "why": "El certificado visita todos los vértices y regresa al inicio. Puede verificarse en tiempo polinomial, lo que sitúa el problema de decisión en NP."
  },
  {
    "topic": 5,
    "title": "Ciclos y clases de complejidad",
    "context": "El grafo es no dirigido, simple, conexo y tiene cuatro vértices. grado almacena los grados en orden de vértice.",
    "code": "vector<int> grado{2, 2, 2, 2};\nbool pares = all_of(grado.begin(), grado.end(),\n                    [](int d) { return d % 2 == 0; });\ncout << pares;",
    "q": "Si A es NP-completo, B está en NP y A se reduce a B en tiempo polinomial, ¿qué se deduce?",
    "opts": [
      "B pertenece necesariamente a P",
      "B es NP-completo",
      "A y B tienen idéntico tiempo de ejecución",
      "B no está en NP"
    ],
    "a": 1,
    "why": "Resolver B permite resolver A mediante la reducción. Así, B es NP-difícil y además pertenece a NP."
  },
  {
    "topic": 6,
    "title": "Abstracción y tipos de datos abstractos",
    "context": "Esta clase se define fuera de main. La operación retirar requiere una bolsa no vacía.",
    "code": "template<class T>\nclass Bolsa {\n    vector<T> datos;\npublic:\n    void guardar(T x) { datos.push_back(x); }\n    T retirar() {\n        T x = datos.back();\n        datos.pop_back();\n        return x;\n    }\n};\n// En main\nBolsa<char> b;\nb.guardar('M'); b.guardar('R');\ncout << b.retirar();",
    "q": "¿Qué comportamiento ofrece la interfaz?",
    "opts": [
      "Una fila de prioridad que siempre devuelve R",
      "Una pila que devuelve R",
      "Un conjunto ordenado que devuelve M",
      "Una fila que devuelve M"
    ],
    "a": 1,
    "why": "retirar devuelve el último elemento guardado. La plantilla permite usar ese contrato con distintos tipos."
  },
  {
    "topic": 6,
    "title": "Abstracción y tipos de datos abstractos",
    "context": "Esta clase se define fuera de main. La operación retirar requiere una bolsa no vacía.",
    "code": "template<class T>\nclass Bolsa {\n    vector<T> datos;\npublic:\n    void guardar(T x) { datos.push_back(x); }\n    T retirar() {\n        T x = datos.back();\n        datos.pop_back();\n        return x;\n    }\n};\n// En main\nBolsa<char> b;\nb.guardar('M'); b.guardar('R');\ncout << b.retirar();",
    "q": "Si cambias el vector privado por una lista, ¿qué debe conservarse para mantener el mismo TDA?",
    "opts": [
      "Las direcciones de memoria originales",
      "El acceso por índice dentro de main",
      "El contrato observable de guardar y retirar",
      "La capacidad interna del vector"
    ],
    "a": 2,
    "why": "El llamador depende de las operaciones y de su significado. La representación queda encapsulada."
  }
];
