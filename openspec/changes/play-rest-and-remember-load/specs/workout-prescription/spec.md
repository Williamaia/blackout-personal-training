# Spec Delta

## ADDED Requirements

### Requirement: Última carga realizada na ficha
Ao finalizar uma sessão, cada exercício com pelo menos uma série concluída MUST gravar na ficha a carga da última série concluída daquele exercício. O texto de reps-alvo MUST NOT ser sobrescrito. A carga só muda se o usuário registrou um valor diferente; o sistema MUST NOT somar kg sozinho.

#### Scenario: Finalizar com carga nova
- **GIVEN** Hack na ficha com 40 kg e sessão com última série concluída em 42,5 kg
- **WHEN** o usuário finaliza o treino
- **THEN** a ficha do Hack passa a 42,5 kg e o alvo de reps permanece o mesmo
