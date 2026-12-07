// Dados gerais do estúdio. Troque os valores marcados com TODO.
export const site = {
  name: "Bewear Studio",
  owner: "Hércules",
  city: "Patos, PB",
  description:
    "Estúdio de criação em Patos, PB: identidade visual, sites, landing pages e gestão de Instagram para o comércio local.",
  url: "https://bewear-studio.vercel.app", // TODO: trocar pelo domínio final quando o Hércules registrar
  // Texto de apresentação (rascunho da Clara, seção 2 de textos-prospeccao-bewear.md).
  // Aguardando aprovação do Hércules antes de publicar.
  about: [
    "A Bewear Studio é um estúdio de criação em Patos, na Paraíba.",
    "Fazemos identidade visual, sites, landing pages e Instagram gerenciado para pequenas empresas.",
    "Do logo ao primeiro cliente que chega pelo WhatsApp, a gente cuida da sua imagem para você cuidar do seu negócio.",
  ],
  whatsapp: "5583999170411",
  whatsappDisplay: "(83) 99917-0411",
  instagram: "studio.bewear", // só o @, sem "@" e sem URL
  behance: "https://www.behance.net/hrcules",
  email: "contato@bewearstudio.com.br", // TODO
};

export function whatsappLink(message = "Olá! Vim pelo site do Bewear Studio e quero um orçamento.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const instagramLink = site.instagram ? `https://www.instagram.com/${site.instagram}` : null;
