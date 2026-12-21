// Conteúdo do site de instruções do Sculptor.
// Para pôr um vídeo novo: preencha "fonte" e mude "estado" para "pronto".
//
// "fonte" aceita:
//   - um link do YouTube (de preferência "não listado"): "https://youtu.be/XXXXXXXX"
//   - um link do Google Drive: "https://drive.google.com/file/d/ID/view"
//   - um arquivo .mp4 (caminho relativo ou link direto): "videos/01-apresentacao-do-site.mp4"
//
// "avisos": pontos do vídeo em que algo do sistema ainda vai mudar.
//   "t" é o tempo no vídeo em segundos (clicar no aviso pula para esse ponto, em .mp4 e YouTube).

window.CONTEUDO = {
  titulo: "Sculptor · Instruções de uso",
  modulos: [
    {
      id: "primeiros-passos",
      nome: "Primeiros passos",
      resumo: "O que é o site, o que é o painel e como entrar.",
      secoes: [
        {
          id: "apresentacao-do-site",
          nome: "Apresentação do site",
          duracao: "0:51",
          estado: "pronto",
          fonte: "videos/01-apresentacao-do-site.mp4",
          resumo: "Um passeio pelo site do salão, como a cliente vê."
        },
        {
          id: "acesso-ao-painel",
          nome: "Acesso ao painel",
          duracao: "1:30",
          estado: "pronto",
          fonte: "videos/02-acesso-ao-painel.mp4",
          resumo: "Como entrar no painel e o que aparece primeiro."
        }
      ]
    },
    {
      id: "cadastros",
      nome: "Cadastros",
      resumo: "O primeiro passo: configurar o salão antes de usar a agenda.",
      secoes: [
        {
          id: "cadastros-salao",
          nome: "Cadastros e dados do salão",
          duracao: "12:51",
          estado: "pronto",
          fonte: "videos/04-cadastros-salao.mp4",
          resumo: "As opções de cadastro e os dados principais do salão.",
          avisos: [
            { t: 343, texto: "Marcações em aberto por cliente: o campo deve ser revisto ou retirado." }
          ]
        },
        {
          id: "feriados-e-folgas",
          nome: "Feriados e folgas",
          duracao: "5:35",
          estado: "pronto",
          fonte: "videos/03-feriados-e-folgas.mp4",
          resumo: "Como fechar o salão em feriados e marcar folgas."
        },
        {
          id: "servicos",
          nome: "Serviços",
          duracao: "16:15",
          estado: "pronto",
          fonte: "videos/05-servicos.mp4",
          resumo: "Cadastro de serviços, categorias, preço e tempo por tamanho.",
          avisos: [
            { t: 31, texto: "Os campos Grupo e Categoria serão revistos." },
            { t: 67, texto: "Os cards do site serão ligados às categorias cadastradas." },
            { t: 162, texto: "\"Preço muda com tamanho\" e \"tempo muda com tamanho\" serão ajustados." },
            { t: 960, texto: "Outras melhorias do painel estão a caminho." }
          ]
        },
        {
          id: "equipamentos-e-pagamentos",
          nome: "Equipamentos e pagamentos",
          duracao: "4:47",
          estado: "pronto",
          fonte: "videos/06-equipamentos-e-pagamentos.mp4",
          resumo: "Equipamentos do salão e formas de pagamento aceitas."
        },
        {
          id: "promocoes-e-pacotes",
          nome: "Promoções e pacotes",
          duracao: "10:09",
          estado: "pronto",
          fonte: "videos/07-promocoes-e-pacotes.mp4",
          resumo: "Descontos de datas especiais, aniversário e pacotes de serviços.",
          avisos: [
            { t: 484, texto: "Na versão final, o pacote do dia terá desconto em cada serviço, em vez de preço fixo." }
          ]
        },
        {
          id: "produtos-e-variaveis",
          nome: "Produtos e variáveis",
          duracao: "8:03",
          estado: "pronto",
          fonte: "videos/08-produtos-e-variaveis.mp4",
          resumo: "Cadastro de produtos e suas variações.",
          avisos: [
            { t: 67, texto: "O cadastro de produtos vai ser melhorado." },
            { t: 152, texto: "As variáveis ainda são um protótipo e serão fechadas depois do retorno do salão." }
          ]
        }
      ]
    },
    {
      id: "agenda",
      nome: "Agenda",
      resumo: "Marcar, mover e acompanhar os horários do dia.",
      secoes: [
        {
          id: "agenda",
          nome: "Usando a agenda",
          duracao: "7:01",
          estado: "pronto",
          fonte: "videos/12-agenda.mp4",
          resumo: "Marcar, mover e acompanhar os horários do dia.",
          avisos: [
            { t: 199, texto: "O aviso dos horários livres vai ser encurtado." }
          ]
        },
        {
          id: "whatsapp-na-agenda",
          nome: "WhatsApp na agenda",
          duracao: "8:42",
          estado: "pronto",
          fonte: "videos/13-whatsapp-na-agenda.mp4",
          resumo: "Como o WhatsApp se liga à agenda."
        },
        {
          id: "comanda-e-pagamento",
          nome: "Comanda e pagamento",
          duracao: "4:31",
          estado: "pronto",
          fonte: "videos/14-comanda-e-pagamento.mp4",
          resumo: "Abrir a comanda do atendimento e receber o pagamento."
        },
        {
          id: "marcacao-no-balcao-e-busca-de-cliente",
          nome: "Marcação no balcão e busca de cliente",
          duracao: "4:46",
          estado: "pronto",
          fonte: "videos/15-marcacao-no-balcao-e-busca-de-cliente.mp4",
          resumo: "Marcar um horário no balcão e encontrar a cliente no cadastro."
        },
        {
          id: "faltas-marcacao-pelo-site-e-bloqueio",
          nome: "Faltas, marcação pelo site e bloqueio",
          duracao: "4:09",
          estado: "pronto",
          fonte: "videos/16-faltas-marcacao-pelo-site-e-bloqueio.mp4",
          resumo: "Registrar faltas, ver as marcações feitas pelo site e bloquear horários.",
          avisos: [
            { t: 118, texto: "Com \"sem preferência\", o site vai oferecer o horário de quem estiver livre em vez de mandar só para o WhatsApp." }
          ]
        },
        {
          id: "busca-e-cadastro-de-cliente-no-agendamento",
          nome: "Busca e cadastro de cliente no agendamento",
          duracao: "2:01",
          estado: "pronto",
          fonte: "videos/17-busca-e-cadastro-de-cliente-no-agendamento.mp4",
          resumo: "Encontrar a cliente ou cadastrar uma nova na hora de marcar."
        },
        {
          id: "pacotes-na-agenda",
          nome: "Pacotes na agenda",
          duracao: "8:10",
          estado: "pronto",
          fonte: "videos/18-pacotes-na-agenda.mp4",
          resumo: "Como os pacotes aparecem e são marcados na agenda.",
          avisos: [
            { t: 164, texto: "O pacote do dia vai ter desconto em cada serviço, em vez de preço fixo." }
          ]
        }
      ]
    },
    {
      id: "clientes",
      nome: "Clientes",
      resumo: "Ficha de cada cliente, histórico e contato.",
      secoes: [
        {
          id: "ficha-e-busca",
          nome: "Ficha e busca de clientes",
          duracao: "5:54",
          estado: "pronto",
          fonte: "videos/19-clientes-ficha-e-busca.mp4",
          resumo: "Buscar uma cliente, ver a ficha, juntar fichas repetidas e adicionar cliente."
        },
        {
          id: "lembretes-e-aniversarios",
          nome: "Lembretes e aniversários",
          duracao: "5:03",
          estado: "pronto",
          fonte: "videos/20-clientes-lembretes-e-aniversarios.mp4",
          resumo: "Os lembretes e os aniversários das clientes."
        }
      ]
    },
    {
      id: "caixa",
      nome: "Caixa",
      resumo: "Comandas, filtros e o controle do caixa.",
      secoes: [
        {
          id: "comandas-e-filtros",
          nome: "Comandas e filtros",
          duracao: "6:10",
          estado: "pronto",
          fonte: "videos/21-caixa-comandas-e-filtros.mp4",
          resumo: "As comandas no caixa e como filtrar o que aparece."
        },
        { id: "mais-caixa", nome: "Mais aulas do caixa", estado: "em-breve" }
      ]
    },
    {
      id: "equipe",
      nome: "Equipe",
      resumo: "Profissionais do salão e os acessos de cada uma.",
      secoes: [
        {
          id: "registro-de-profissional",
          nome: "Registro de profissional",
          duracao: "4:49",
          estado: "pronto",
          fonte: "videos/09-registro-de-profissional.mp4",
          resumo: "Como cadastrar uma pessoa da equipe e dar o acesso dela.",
          avisos: [
            { t: 38, texto: "As permissões de acesso vão poder ser escolhidas para cada pessoa no cadastro." },
            { t: 170, texto: "Vai dar para escolher \"dono\" ao adicionar uma pessoa." }
          ]
        },
        {
          id: "ficha-do-profissional",
          nome: "Ficha do profissional",
          duracao: "7:32",
          estado: "pronto",
          fonte: "videos/10-ficha-do-profissional.mp4",
          resumo: "A ficha de cada profissional e o que dá para ajustar nela.",
          avisos: [
            { t: 361, texto: "O dono vai receber por e-mail a tabela de clientes e do caixa antes da limpeza automática." }
          ]
        },
        {
          id: "painel-da-equipe",
          nome: "Painel da equipe",
          duracao: "6:44",
          estado: "pronto",
          fonte: "videos/11-painel-da-equipe.mp4",
          resumo: "O que cada profissional vê quando entra no painel.",
          avisos: [
            { t: 111, texto: "O telefone vai ser obrigatório no agendamento." },
            { t: 138, texto: "A duração das mechas neste exemplo está errada no cadastro de teste." }
          ]
        }
      ]
    },
    {
      id: "site",
      nome: "Site",
      resumo: "O que o site mostra e como ele se liga ao painel.",
      secoes: [{ id: "site", nome: "O site no dia a dia", estado: "em-breve" }]
    },
    {
      id: "funcionamento-completo",
      nome: "Funcionamento completo",
      resumo: "Um atendimento do começo ao fim: da marcação ao caixa.",
      secoes: [{ id: "funcionamento-completo", nome: "Do agendamento ao caixa", estado: "em-breve" }]
    }
  ]
};
