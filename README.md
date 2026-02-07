# Uppercase Converter

Uma extensão do Chrome simples e eficiente para converter texto em CAIXA ALTA.

---

## 📋 Sumário

<img src="Extensao-foto2.jpg" align="right" width="150" alt="Chrome extension popup interface showing a text input field labeled textInput, a convert button, and output area displaying uppercase converted text, demonstrating the Uppercase Converter extension in action">

* [Visão Geral](#visao-geral)
* [Funcionalidades](#funcionalidades)
* [Como Funciona](#como-funciona)
* [Estrutura do Projeto](#estrutura-do-projeto)
* [Instalação](#instalacao)
* [Uso](#uso)
* [Melhorias Realizadas](#melhorias-realizadas)

<br clear="right"/>

## 🎯 Visão Geral

**Uppercase Converter** é uma ferramenta de produtividade para desenvolvedores, redatores e qualquer pessoa que precise converter texto para caixa alta rapidamente. A extensão oferece uma interface simples e intuitiva diretamente no navegador.

**Versão:** 1.0  
**Compatibilidade:** Chrome (Manifest V3)

---

## ✨ Funcionalidades

- ✅ Conversão instantânea de texto para CAIXA ALTA
- ✅ Interface minimalista e amigável
- ✅ Suporta textos de qualquer comprimento
- ✅ Acesso rápido pelo ícone na barra de extensões

---

## 🔧 Como Funciona

O fluxo de operação é simples e direto:

1. **Interface de Usuário:** Clique no ícone da extensão para abrir o popup
2. **Entrada de Dados:** Digite ou cole qualquer texto no campo de entrada
3. **Processamento:** Clique no botão "Convert" para converter
4. **Resultado:** O texto transformado aparece instantaneamente na área de resultado

---

## 📁 Estrutura do Projeto

```
EXTENSIONS/
├── manifest.json      # Configuração da extensão (Manifest V3)
├── index.html         # Interface do usuário (popup)
├── script.js          # Lógica da conversão
└── README.md          # Este arquivo
```

### Arquivos Principais

| Arquivo | Propósito |
|---------|-----------|
| **manifest.json** | Define metadados e configurações da extensão |
| **index.html** | Interface visual (campo de entrada e botão) |
| **script.js** | Lógica de conversão e manipulação DOM |

---

## 🚀 Instalação

1. Clone ou baixe este repositório
2. Abra Chrome e acesse `chrome://extensions/`
3. Ative o **Modo de desenvolvedor** (canto superior direito)
4. Clique em **Carregar extensão expandida**
5. Selecione a pasta do projeto

---

## 💡 Uso

1. Clique no ícone da extensão na barra superior do navegador
2. Digite ou cole o texto desejado
3. Clique no botão "Convert"
4. O texto em CAIXA ALTA será exibido instantaneamente

---

## 📝 Melhorias Realizadas (Versão Original vs. Atual)

As alterações focaram em três pilares: correção de erros técnicos, atualização de padrões do Google e profissionalização.

| Aspecto | Antes | Depois | Motivo |
|--------|--------|--------|--------|
| **Versão do Manifest** | `browser_action` | `action` | Conformidade com Manifest V3 |
| **Nome da Extensão** | "Caixa alta" / "Transformar" | "Uppercase Converter" / "Convert" | Padronização internacional |
| **IDs de Elementos** | `texto`, `btn` | `textInput`, `convertBtn` | Maior clareza no código |
| **Posição do Script** | `<head>` | Antes de `</body>` | Garante carregamento correto do DOM |

## Configurar arquivo README.md com Copilot

## Decidir se aceita ou descarta o que a IA sugeriu.

**🟢 Se clicar em Keep (Manter)**
O que faz: Você confirma que gostou das alterações.

**Resultado:** O código novo (que aparece na área verde) é salvo oficialmente no arquivo. As marcações coloridas (verde e vermelho) somem e o arquivo volta ao estado normal de edição, mas agora com o novo conteúdo integrado.

🔴 Se clicar em Undo (Desfazer)
O que faz: Você rejeita as sugestões da IA.

Resultado: O editor remove todas as alterações propostas e o arquivo volta a ser exatamente como era antes da IA mexer nele. É como se a sugestão nunca tivesse existido.

## Entendendo as Cores na Tela

Cor	Significado
**Vermelho (Topo)**	É o código antigo que a IA sugere remover.
**Verde (Baixo)**	É o código novo que a IA está sugerindo inserir.

