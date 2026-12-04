const arquivos = [
  "trabalho_algoritmos_p1.pdf",
  "trabalho_banco_dados.docx",
  "trabalho_redes_computadores.pdf",
  "trabalho_engenharia_software.pptx",
  "artigo_inteligencia_artificial.pdf",
  "artigo_seguranca_informacao.pdf",
  "resumo_calculo_1.docx",
  "resumo_estatistica.pdf",
  "codigo_estrutura_dados.js",
  "diagrama_classes_uml.png",
  "apresentacao_tcc_final.pptx",
  "cronograma_semestre_2026.xlsx"
];

const arquivosPDF = arquivos.filter((arquivo) => arquivo.endsWith(".pdf"));

console.log("--- Arquivos em PDF ---");
console.log(arquivosPDF);

const arquivosTrabalho = arquivos.filter((arquivo) => arquivo.startsWith("trabalho"));

console.log("\n--- Arquivos que começam com 'trabalho' ---");
console.log(arquivosTrabalho);

const arquivoBuscado = "apresentacao_tcc_final.pptx";
const existeNaLista = arquivos.includes(arquivoBuscado);

console.log("\n--- Verificação de arquivo ---");
console.log(`O arquivo "${arquivoBuscado}" está na lista?`, existeNaLista);
