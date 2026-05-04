## Introduccion
El patron de state, es un patron que sirve para modificar el comportamiento de un objeto en especifico, y cuando su estado interno cambia, este hace que el objeto pareciera que 
cambiara de clase en el estado de ejecucion. Este en lugar de utilizar multiples estructuras puede manejra distintos comportamientos, ya que el patron encapsula cada estado 
dentro de una clase independiente. De forma que el objeto delege la ejecucion a ciertas acciones del estado actual de donde este se encuentre, haciendo un diseño mas limpio y modular.

## Diagrama de estados
<img width="2213" height="1244" alt="mermaid-diagram-2026-05-04-002607" src="https://github.com/user-attachments/assets/74be4105-ba75-4682-8b35-900fa7a7f859" />

## Diagrama UML
<img width="4819" height="2892" alt="mermaid-diagram-2026-05-04-002700" src="https://github.com/user-attachments/assets/8babd9db-cc86-4f64-8750-a64f024dfeff" />

## Conclusion
El patron de State, como tal sivrve mas para el tema del diseño orientado a objetos, ya que reemplaza condiciones por polimorfismo, ya que este solo delega en el objeto 
que representa un estado en especifico. Este permite una forma mas limpia de manejar cambnios de comportamiento por medio de la funcion del estado interno de un objeto
facilitando la modularidad del sistema sin modificar codigo existente, y vuelve mas facil el incrementar el numero de clases a utilizar.
