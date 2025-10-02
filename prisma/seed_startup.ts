import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
    await prisma.startup.createMany({
        data: [
            {
                name: "TechNova",
                cnpj: "12345678000101",
                segment: "Saúde",
                problems: "Monitoramento remoto de pacientes",
                technologies: ["IoT", "AI"],
                stage: "OPERACAO",
                location: "São Paulo - SP",
                founders: ["João Silva", "Maria Santos"],
                pitch: "Startup focada em IoT para saúde preventiva.",
                links: { site: "https://technova.com", deck: "link-deck", demo: "link-demo" }
            },
            {
                name: "GreenFuture",
                cnpj: "98765432000155",
                segment: "Energia",
                problems: "Energia limpa e renovável",
                technologies: ["Solar", "Blockchain"],
                stage: "TRACAO",
                location: "Curitiba - PR",
                founders: ["Lucas Lima", "Carla Souza"],
                pitch: "Energia sustentável com rastreabilidade blockchain.",
                links: { site: "https://greenfuture.com" }
            },
            {
                name: "EduNext",
                cnpj: "11122233000144",
                segment: "Educação",
                problems: "Personalização do ensino online",
                technologies: ["AI", "Analytics"],
                stage: "IDEACAO",
                location: "Belo Horizonte - MG",
                founders: ["Ana Paula", "Ricardo Torres"],
                pitch: "Plataforma que adapta conteúdos ao estilo de aprendizagem.",
                links: { site: "https://edunext.com" }
            },
            {
                name: "AgroSmart",
                cnpj: "55566677000188",
                segment: "AgroTech",
                problems: "Monitoramento climático em lavouras",
                technologies: ["IoT", "Big Data"],
                stage: "OPERACAO",
                location: "Ribeirão Preto - SP",
                founders: ["Carlos Mendes"],
                pitch: "Sensores inteligentes para agricultura de precisão.",
                links: { site: "https://agrosmart.com" }
            },
            {
                name: "FinBuddy",
                cnpj: "44433322000177",
                segment: "Fintech",
                problems: "Educação financeira para jovens",
                technologies: ["Mobile", "Gamificação"],
                stage: "TRACAO",
                location: "Recife - PE",
                founders: ["Fernanda Costa", "Thiago Rocha"],
                pitch: "App gamificado para educação financeira.",
                links: { site: "https://finbuddy.com" }
            },
            {
                name: "MediConnect",
                cnpj: "66655544000122",
                segment: "Saúde",
                problems: "Integração de dados entre hospitais",
                technologies: ["Blockchain", "APIs"],
                stage: "ESCALA",
                location: "São Paulo - SP",
                founders: ["Marcos Aurélio", "Cláudia Lima"],
                pitch: "Blockchain para interoperabilidade de dados médicos.",
                links: { site: "https://mediconnect.com" }
            },
            {
                name: "FoodChain",
                cnpj: "22233344000166",
                segment: "Alimentação",
                problems: "Rastreabilidade de alimentos",
                technologies: ["Blockchain", "IoT"],
                stage: "TRACAO",
                location: "Porto Alegre - RS",
                founders: ["Pedro Alves"],
                pitch: "Rastreabilidade de ponta a ponta na cadeia de alimentos.",
                links: { site: "https://foodchain.com" }
            },
            {
                name: "UrbanFlow",
                cnpj: "99988877000111",
                segment: "Mobilidade",
                problems: "Gestão de tráfego urbano",
                technologies: ["AI", "IoT", "Big Data"],
                stage: "OPERACAO",
                location: "São Paulo - SP",
                founders: ["Juliana Martins"],
                pitch: "Soluções para tráfego inteligente em grandes cidades.",
                links: { site: "https://urbanflow.com" }
            },
            {
                name: "BioCare",
                cnpj: "33344455000177",
                segment: "Saúde",
                problems: "Diagnóstico precoce de doenças raras",
                technologies: ["AI", "Machine Learning"],
                stage: "IDEACAO",
                location: "Campinas - SP",
                founders: ["Rafael Nogueira"],
                pitch: "Algoritmos para auxiliar no diagnóstico precoce.",
                links: { site: "https://biocare.com" }
            },
            {
                name: "CleanSea",
                cnpj: "12398765000109",
                segment: "Meio Ambiente",
                problems: "Poluição marinha",
                technologies: ["Robótica", "IoT"],
                stage: "OPERACAO",
                location: "Florianópolis - SC",
                founders: ["Sofia Ramos", "Daniel Farias"],
                pitch: "Robôs autônomos para coleta de resíduos no mar.",
                links: { site: "https://cleansea.com" }
            },
            {
                name: "EnergyNet",
                cnpj: "43215678000123",
                segment: "Energia",
                problems: "Armazenamento descentralizado",
                technologies: ["Blockchain", "IoT"],
                stage: "ESCALA",
                location: "Belo Horizonte - MG",
                founders: ["Felipe Costa"],
                pitch: "Marketplace descentralizado para troca de energia.",
                links: { site: "https://energynet.com" }
            },
            {
                name: "MindTrack",
                cnpj: "12345098700011",
                segment: "Saúde Mental",
                problems: "Monitoramento de bem-estar",
                technologies: ["AI", "Wearables"],
                stage: "TRACAO",
                location: "São Paulo - SP",
                founders: ["Luana Dias", "Paulo Henrique"],
                pitch: "Wearables para acompanhar saúde mental em tempo real.",
                links: { site: "https://mindtrack.com" }
            },
            {
                name: "EcoBuild",
                cnpj: "76543210000155",
                segment: "Construção",
                problems: "Materiais sustentáveis",
                technologies: ["Biotech", "Nanotech"],
                stage: "IDEACAO",
                location: "Curitiba - PR",
                founders: ["Mariana Lopes"],
                pitch: "Materiais de construção ecológicos e inovadores.",
                links: { site: "https://ecobuild.com" }
            },
            {
                name: "DataShield",
                cnpj: "87654321000198",
                segment: "Cibersegurança",
                problems: "Proteção de dados empresariais",
                technologies: ["AI", "Blockchain"],
                stage: "ESCALA",
                location: "Brasília - DF",
                founders: ["Rodrigo Silva"],
                pitch: "Plataforma de proteção de dados com AI.",
                links: { site: "https://datashield.com" }
            },
            {
                name: "AgriSense",
                cnpj: "12349876000121",
                segment: "AgroTech",
                problems: "Detecção de pragas em plantações",
                technologies: ["Drones", "AI"],
                stage: "OPERACAO",
                location: "Goiânia - GO",
                founders: ["Fábio Carvalho"],
                pitch: "Drones inteligentes para identificar pragas em lavouras.",
                links: { site: "https://agrisense.com" }
            },
            {
                name: "SkillUp",
                cnpj: "55588822000188",
                segment: "Educação",
                problems: "Capacitação profissional rápida",
                technologies: ["Mobile", "Gamificação"],
                stage: "TRACAO",
                location: "Fortaleza - CE",
                founders: ["Tatiana Gomes"],
                pitch: "Plataforma mobile para capacitação por microcursos.",
                links: { site: "https://skillup.com" }
            },
            {
                name: "AquaSave",
                cnpj: "11199933000155",
                segment: "Meio Ambiente",
                problems: "Uso racional da água",
                technologies: ["IoT", "Analytics"],
                stage: "OPERACAO",
                location: "Manaus - AM",
                founders: ["Henrique Matos"],
                pitch: "Sensores IoT para economia de água em indústrias.",
                links: { site: "https://aquasave.com" }
            },
            {
                name: "NeoBank",
                cnpj: "32165498000166",
                segment: "Fintech",
                problems: "Inclusão bancária digital",
                technologies: ["Mobile", "Cloud"],
                stage: "ESCALA",
                location: "São Paulo - SP",
                founders: ["Camila Ferreira", "José Roberto"],
                pitch: "Banco digital focado em inclusão de desbancarizados.",
                links: { site: "https://neobank.com" }
            },
            {
                name: "HealthTrack",
                cnpj: "56473829000177",
                segment: "Saúde",
                problems: "Acompanhamento de pacientes crônicos",
                technologies: ["AI", "Wearables"],
                stage: "TRACAO",
                location: "Rio de Janeiro - RJ",
                founders: ["Gustavo Pereira"],
                pitch: "Wearables para monitoramento contínuo de saúde.",
                links: { site: "https://healthtrack.com" }
            },
            {
                name: "LogiChain",
                cnpj: "99887766000155",
                segment: "Logística",
                problems: "Rastreabilidade de entregas",
                technologies: ["Blockchain", "IoT"],
                stage: "OPERACAO",
                location: "Campinas - SP",
                founders: ["André Souza"],
                pitch: "Plataforma para logística rastreável e segura.",
                links: { site: "https://logichain.com" }
            }
        ]
    })
}

main()
    .then(() => console.log("Seed de 20 startups criado 🚀"))
    .catch(e => console.error(e))
    .finally(() => prisma.$disconnect())
