# Decisiones de arquitectura (ADR)

Cada archivo de esta carpeta registra **una** decisión técnica: qué se decidió, por qué y qué
consecuencias tiene. Sirven para que quien llegue después al club entienda por qué el proyecto es
como es.

## Reglas

- Un ADR por decisión, numerado en orden: `0002-titulo-corto.md`, `0003-…`.
- Se escriben para decisiones que cuesta revertir o que alguien podría cuestionar después.
- Entran por PR, como cualquier otro cambio.
- No se reescriben. Si una decisión cambia, se escribe un ADR nuevo y el viejo pasa a
  «Reemplazada por 000N».

## Índice

| Número                                           | Decisión                                                        | Estado   |
| ------------------------------------------------ | --------------------------------------------------------------- | -------- |
| [0001](0001-kit-solo-en-paginas-informativas.md) | El kit de taste-skill solo en las páginas informativas          | Aceptada |
| [0002](0002-skill-2-6-solo-para-revisar.md)      | Taste Skill 2.6 revisa el diseño; el sitio sigue con el kit 2.5 | Aceptada |

## Plantilla

```markdown
# 000N. Título de la decisión

- **Fecha:** AAAA-MM-DD
- **Estado:** Propuesta | Aceptada | Reemplazada por 000M

## Contexto

Qué problema hay y qué lo hace importante ahora.

## Alternativas consideradas

1. Opción, con sus ventajas y desventajas.
2. …

## Decisión

Qué se eligió y cómo se aplica.

## Consecuencias

Qué se gana, qué se pierde y qué queda pendiente.
```
