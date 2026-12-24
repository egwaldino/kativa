import type { Service } from "@/types/service";

export const demoServices: Service[] = [
  {
    id: "unhas-de-gel",
    name: "Unhas de gel",
    description: "Aplicação de gel e acabamento personalizado.",
    duration: 30,
    price: 2500,
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
    imageDescription: "Manicure com unhas de gel decoradas",
  },
  {
    id: "unhas-de-natal",
    name: "Unhas de Natal",
    description: "Decoração temática para a época festiva.",
    duration: 35,
    price: 5000,
    image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85",
    imageDescription: "Manicure festiva com decoração de unhas",
  },
  {
    id: "gelinho",
    name: "Gelinho",
    description: "Verniz de longa duração com acabamento brilhante.",
    duration: 25,
    price: 3000,
    image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85",
    imageDescription: "Aplicação de verniz gelinho",
  },
];
