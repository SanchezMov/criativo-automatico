# Pacote Criativo-automático

Skill do Claude para produzir criativos 1080x1440 de óticas a partir de demandas, com memória de preferências.

## Conteúdo
- `Criativo-automatico/` : o plugin (pasta que o Claude instala)
  - `skills/criativos-fluxo-completo/SKILL.md` : a skill (setup de primeiro uso + fluxo completo + vídeo IA)
  - `.../ferramentas/render/` : render.mjs (Playwright → PNG), cutout/alpha (recortes), meta-gen/meta-frames (overlay de vídeo)
  - `.../ferramentas/fontes/` : Montserrat e Playfair Display
  - `.../modelos/` : memoria-base.md (regras e preferências validadas) e dois geradores de artes de exemplo
- `Criativo-automatico.zip` : o mesmo plugin compactado

## Como instalar
1. No app Claude, abra Plugins/Skills e instale o plugin a partir da pasta `Criativo-automatico` (ou do zip).
2. Chame `/Criativo-automático`. No primeiro uso a skill conduz o setup (Chrome, logins, projetos, pastas) e cria o `memória.md`.

## Observações
- Os ids do ClickUp (lista e usuário) ficam como placeholders; preencha no setup guiado.
- Os geradores de exemplo têm caminhos a adaptar antes de rodar.
