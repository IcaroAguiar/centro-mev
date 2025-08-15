// Interfaces TypeScript para tipos de dados
export interface Course {
  id: number;
  title: string;
  description: string;
  duration: string;
  price: string;
  imageUrl: string;
  category: string;
  level: string;
}

export interface Testimonial {
  id: number;
  studentName: string;
  text: string;
  imageUrl: string;
  course: string;
  rating: number;
}

export interface Instructor {
  id: number;
  name: string;
  title: string;
  bio: string;
  imageUrl: string;
  specialties: string[];
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

// Dados mock dos cursos
export const courses: Course[] = [
  {
    id: 1,
    title: "Mecânica Básica de Automóveis",
    description: "Aprenda os fundamentos da mecânica automotiva com foco em manutenção preventiva e diagnóstico de problemas comuns.",
    duration: "40 horas",
    price: "R$ 899,00",
    imageUrl: "/images/mecanica-basica.jpg",
    category: "Mecânica",
    level: "Iniciante"
  },
  {
    id: 2,
    title: "Eletrônica Automotiva Avançada",
    description: "Domine os sistemas eletrônicos modernos dos veículos, incluindo injeção eletrônica e diagnóstico computadorizado.",
    duration: "60 horas",
    price: "R$ 1.299,00",
    imageUrl: "/images/eletronica-automotiva.jpg",
    category: "Eletrônica",
    level: "Avançado"
  },
  {
    id: 3,
    title: "Soldagem e Funilaria Automotiva",
    description: "Técnicas profissionais de soldagem e reparo de carroceria para restauração e manutenção veicular.",
    duration: "50 horas",
    price: "R$ 1.099,00",
    imageUrl: "/images/soldagem-funilaria.jpg",
    category: "Soldagem",
    level: "Intermediário"
  },
  {
    id: 4,
    title: "Suspensão e Direção",
    description: "Especialização em sistemas de suspensão, direção e alinhamento para máximo conforto e segurança.",
    duration: "35 horas",
    price: "R$ 799,00",
    imageUrl: "/images/suspensao-direcao.jpg",
    category: "Mecânica",
    level: "Intermediário"
  },
  {
    id: 5,
    title: "Motor e Transmissão",
    description: "Curso completo sobre motor de combustão interna e sistemas de transmissão manual e automática.",
    duration: "70 horas",
    price: "R$ 1.499,00",
    imageUrl: "/images/motor-transmissao.jpg",
    category: "Mecânica",
    level: "Avançado"
  },
  {
    id: 6,
    title: "Ar Condicionado Automotivo",
    description: "Instalação, manutenção e reparo de sistemas de climatização veicular com foco em eficiência energética.",
    duration: "30 horas",
    price: "R$ 699,00",
    imageUrl: "/images/ar-condicionado.jpg",
    category: "Climatização",
    level: "Iniciante"
  }
];

// Dados mock dos depoimentos
export const testimonials: Testimonial[] = [
  {
    id: 1,
    studentName: "Carlos Silva",
    text: "O curso de mecânica básica mudou minha vida. Hoje trabalho em uma oficina renomada e já estou planejando abrir meu próprio negócio!",
    imageUrl: "/images/student-carlos.jpg",
    course: "Mecânica Básica de Automóveis",
    rating: 5
  },
  {
    id: 2,
    studentName: "Maria Santos",
    text: "As aulas práticas e a qualidade dos equipamentos do Centro MEV são excepcionais. Recomendo para quem quer uma formação sólida.",
    imageUrl: "/images/student-maria.jpg",
    course: "Eletrônica Automotiva Avançada",
    rating: 5
  },
  {
    id: 3,
    studentName: "João Oliveira",
    text: "Professores experientes e método de ensino muito eficaz. Em poucos meses já estava aplicando o conhecimento no mercado de trabalho.",
    imageUrl: "/images/student-joao.jpg",
    course: "Soldagem e Funilaria Automotiva",
    rating: 5
  },
  {
    id: 4,
    studentName: "Ana Paula",
    text: "O investimento no curso se pagou rapidamente. A demanda por profissionais qualificados é alta e o Centro MEV me preparou muito bem.",
    imageUrl: "/images/student-ana.jpg",
    course: "Suspensão e Direção",
    rating: 5
  }
];

// Dados mock dos instrutores
export const instructors: Instructor[] = [
  {
    id: 1,
    name: "Roberto Machado",
    title: "Instrutor Sênior de Mecânica",
    bio: "25 anos de experiência em mecânica automotiva, especialista em motores diesel e gasolina.",
    imageUrl: "/images/instructor-roberto.jpg",
    specialties: ["Motores", "Transmissão", "Diagnóstico"]
  },
  {
    id: 2,
    name: "Pedro Almeida",
    title: "Especialista em Eletrônica Automotiva",
    bio: "Engenheiro eletrônico com 15 anos de experiência em sistemas automotivos modernos.",
    imageUrl: "/images/instructor-pedro.jpg",
    specialties: ["Injeção Eletrônica", "Diagnóstico Computadorizado", "ECU"]
  },
  {
    id: 3,
    name: "Miguel Ferreira",
    title: "Mestre em Soldagem",
    bio: "Soldador certificado internacional, especialista em técnicas de soldagem automotiva e industrial.",
    imageUrl: "/images/instructor-miguel.jpg",
    specialties: ["Soldagem MIG/MAG", "Soldagem TIG", "Funilaria"]
  }
];

// Dados mock das perguntas frequentes
export const faqs: FAQ[] = [
  {
    id: 1,
    question: "Qual é a duração dos cursos?",
    answer: "Os cursos variam de 30 a 70 horas, dependendo da complexidade e do nível de especialização. Todos são estruturados para oferecer tanto teoria quanto prática intensiva."
  },
  {
    id: 2,
    question: "Preciso ter experiência prévia?",
    answer: "Não! Oferecemos cursos para todos os níveis, desde iniciantes sem experiência até profissionais que querem se especializar em áreas específicas."
  },
  {
    id: 3,
    question: "Os cursos oferecem certificado?",
    answer: "Sim, todos os cursos emitem certificado de conclusão reconhecido pelo mercado, válido em todo território nacional."
  },
  {
    id: 4,
    question: "Qual é a infraestrutura da escola?",
    answer: "Contamos com oficinas totalmente equipadas, ferramentas profissionais, veículos para prática e laboratórios de eletrônica automotiva de última geração."
  },
  {
    id: 5,
    question: "Há suporte para colocação no mercado?",
    answer: "Sim! Temos parcerias com oficinas e concessionárias da região. Nossos alunos têm acesso a um programa de indicação para oportunidades de trabalho."
  },
  {
    id: 6,
    question: "Posso parcelar o pagamento?",
    answer: "Sim, oferecemos diversas opções de pagamento, incluindo parcelamento em até 12x no cartão de crédito e descontos para pagamento à vista."
  }
];

// Dados da empresa
export const companyInfo = {
  name: "Centro MEV",
  tagline: "Mecânica • Eletrônica • Veículos",
  description: "Há mais de 15 anos formando profissionais qualificados para o mercado automotivo brasileiro.",
  address: "Rua das Oficinas, 123 - Centro Automotivo",
  city: "São Paulo - SP",
  phone: "(11) 99999-9999",
  email: "contato@centromev.com.br",
  social: {
    facebook: "https://facebook.com/centromev",
    instagram: "https://instagram.com/centromev",
    youtube: "https://youtube.com/centromev"
  }
};