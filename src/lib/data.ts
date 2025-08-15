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

// CURSOS VETERINÁRIOS - PLACEHOLDERS
// ⚠️ ATENÇÃO: Dados abaixo são EXEMPLOS para demonstração da interface
// Para obter informações reais sobre cursos, entre em contato via WhatsApp: +55 75 9 8113-5587
export const courses: Course[] = [
  {
    id: 1,
    title: "[Curso de Exemplo] Clínica Veterinária",
    description: "Placeholder - Entre em contato para informações sobre cursos reais de capacitação veterinária oferecidos pelo Centro MEV.",
    duration: "A confirmar",
    price: "A consultar",
    imageUrl: "/images/curso-placeholder-1.jpg",
    category: "Capacitação",
    level: "A definir"
  },
  {
    id: 2,
    title: "[Curso de Exemplo] Medicina Veterinária",
    description: "Placeholder - Entre em contato para informações sobre cursos reais de capacitação veterinária oferecidos pelo Centro MEV.",
    duration: "A confirmar",
    price: "A consultar",
    imageUrl: "/images/curso-placeholder-2.jpg",
    category: "Capacitação",
    level: "A definir"
  },
  {
    id: 3,
    title: "[Curso de Exemplo] Especialização Veterinária",
    description: "Placeholder - Entre em contato para informações sobre cursos reais de capacitação veterinária oferecidos pelo Centro MEV.",
    duration: "A confirmar",
    price: "A consultar",
    imageUrl: "/images/curso-placeholder-3.jpg",
    category: "Capacitação",
    level: "A definir"
  }
];

// DEPOIMENTOS - PLACEHOLDERS
// ⚠️ ATENÇÃO: Depoimentos abaixo são EXEMPLOS para demonstração da interface
// Para obter depoimentos reais, entre em contato via WhatsApp: +55 75 9 8113-5587
export const testimonials: Testimonial[] = [
  {
    id: 1,
    studentName: "Veterinário(a) Participante",
    text: "Depoimento placeholder - Entre em contato com o Centro MEV para conhecer feedback real de profissionais que participaram dos cursos de capacitação.",
    imageUrl: "/images/testimonial-placeholder-1.jpg",
    course: "Curso de Capacitação",
    rating: 5
  },
  {
    id: 2,
    studentName: "Graduando(a) em Medicina Veterinária",
    text: "Depoimento placeholder - Entre em contato com o Centro MEV para conhecer feedback real de estudantes que participaram dos cursos.",
    imageUrl: "/images/testimonial-placeholder-2.jpg",
    course: "Curso de Capacitação",
    rating: 5
  }
];

// INSTRUTORES - PLACEHOLDERS
// ⚠️ ATENÇÃO: Informações abaixo são EXEMPLOS para demonstração da interface
// Para conhecer o corpo docente real, entre em contato via WhatsApp: +55 75 9 8113-5587
export const instructors: Instructor[] = [
  {
    id: 1,
    name: "Equipe de Instrutores Qualificados",
    title: "Médicos Veterinários Especialistas",
    bio: "O Centro MEV conta com uma equipe de profissionais qualificados. Entre em contato para conhecer nosso corpo docente.",
    imageUrl: "/images/instructor-placeholder.jpg",
    specialties: ["Medicina Veterinária", "Capacitação Profissional"]
  }
];

// PERGUNTAS FREQUENTES - INFORMAÇÕES GERAIS
// ⚠️ Informações gerais baseadas no perfil real. Para detalhes específicos, contate: +55 75 9 8113-5587
export const faqs: FAQ[] = [
  {
    id: 1,
    question: "Quem pode participar dos cursos?",
    answer: "Os cursos do Centro MEV são direcionados para médicos veterinários formados e graduandos em Medicina Veterinária. Entre em contato para saber sobre pré-requisitos específicos."
  },
  {
    id: 2,
    question: "Onde fica o Centro MEV?",
    answer: "Estamos localizados em Feira de Santana - BA. Entre em contato via WhatsApp +55 75 9 8113-5587 para informações sobre endereço e localização."
  },
  {
    id: 3,
    question: "Como posso obter mais informações sobre os cursos?",
    answer: "Entre em contato conosco pelo WhatsApp +55 75 9 8113-5587 ou nos siga no Instagram @centromev para informações atualizadas sobre cursos e capacitações."
  },
  {
    id: 4,
    question: "Os cursos oferecem certificado?",
    answer: "Para informações sobre certificação e validade dos cursos, entre em contato diretamente conosco. Teremos prazer em esclarecer todas as suas dúvidas."
  },
  {
    id: 5,
    question: "Qual o investimento para participar?",
    answer: "Os valores dos cursos variam conforme o tipo de capacitação. Entre em contato via WhatsApp para informações sobre preços e formas de pagamento."
  }
];

// DADOS DA EMPRESA - INFORMAÇÕES REAIS VERIFICADAS
// ✅ Informações extraídas do perfil oficial do Instagram @centromev
export const companyInfo = {
  name: "CENTROMEV - Cursos Veterinários", // Real - extraído do Instagram
  tagline: "Cursos de Capacitação para Médicos Veterinários e Graduandos", // Real - bio do Instagram
  description: "Cursos de Capacitação para Médicos Veterinários e Graduandos em Medicina Veterinária", // Real - bio completa
  address: "Feira de Santana", // Real - extraído do Instagram
  city: "Feira de Santana - BA", // Real - confirmado
  phone: "+55 75 9 8113-5587", // Real - verificado no Linktree
  email: "contato@centromev.com.br", // Placeholder - email não confirmado
  social: {
    instagram: "https://instagram.com/centromev", // Real - confirmado
    linktree: "https://linktr.ee/centromev", // Real - extraído do bio
    facebook: "https://facebook.com/centromev", // Placeholder - não confirmado
    youtube: "https://youtube.com/centromev" // Placeholder - não confirmado
  },
  // Dados verificados do Instagram
  verified: {
    followers: "3076+", // Real - extraído
    isBusinessAccount: true, // Real - confirmado
    category: "Digital creator" // Real - extraído
  }
};