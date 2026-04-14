import React, { useState, useMemo, useEffect } from 'react';
import { 
  BookOpen, Clock, MessageCircle, Lightbulb, ChevronRight, ChevronLeft,
  User, Globe, Star, Info, MapPin, ShoppingBag, Heart, Briefcase, 
  Utensils, Plane, Pill, Cpu, Headphones, Languages, Zap
} from 'lucide-react';

const App = () => {
  const [activeModule, setActiveModule] = useState(0);
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  // Função para monitorar o scroll e mostrar o footer apenas no final
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      // Ativa o footer quando o usuário estiver a menos de 100px do fundo
      if (scrollTop + windowHeight >= documentHeight - 100) {
        setIsFooterVisible(true);
      } else {
        setIsFooterVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Checagem inicial
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeModule]); // Re-calcula se mudar de módulo (pois a altura do conteúdo muda)

  // Função para trocar de página e rolar para o topo
  const handlePageChange = (newIndex) => {
    setActiveModule(newIndex);
    setIsFooterVisible(false); // Esconde durante a transição
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Database completa de 600 situações (15 módulos x 4 cards x 10 itens)
  const modules = useMemo(() => [
    {
      id: 1, title: "Módulo 1 — O Início", subtitle: "Greetings & Basics", color: "bg-blue-500", icon: <Globe />,
      content: [
        { topic: "Saudações", items: [
          { en: "Hello", pt: "Olá", phrase: "Hello, how can I help you?" },
          { en: "Good morning", pt: "Bom dia", phrase: "Good morning, sunshine!" },
          { en: "How are you?", pt: "Como vai?", phrase: "How are you doing today?" },
          { en: "What's up?", pt: "E aí?", phrase: "Hey, what's up, man?" },
          { en: "Nice to meet you", pt: "Prazer em conhecer", phrase: "It's nice to meet you, finally." },
          { en: "Long time no see", pt: "Quanto tempo", phrase: "Hey! Long time no see!" },
          { en: "Good night", pt: "Boa noite (despedida)", phrase: "I'm going to bed. Good night." },
          { en: "See you later", pt: "Até logo", phrase: "I have to go now. See you later!" },
          { en: "Take care", pt: "Cuide-se", phrase: "Bye, take care on your way home." },
          { en: "How's it going?", pt: "Como estão as coisas?", phrase: "Hi Sarah, how's it going?" }
        ]},
        { topic: "Números & Horas", items: [
          { en: "One to ten", pt: "Um a dez", phrase: "I have ten fingers." },
          { en: "Eleven to twenty", pt: "Onze a vinte", phrase: "She is twenty years old." },
          { en: "First / Second", pt: "Primeiro / Segundo", phrase: "He finished in first place." },
          { en: "What time is it?", pt: "Que horas são?", phrase: "Excuse me, what time is it?" },
          { en: "It's seven o'clock", pt: "São sete em ponto", phrase: "The meeting starts at seven o'clock." },
          { en: "Half past two", pt: "Duas e meia", phrase: "It is half past two already." },
          { en: "Quarter to five", pt: "Quinze para as cinco", phrase: "Hurry up! It's quarter to five." },
          { en: "Noon / Midnight", pt: "Meio-dia / Meia-noite", phrase: "Let's meet at noon for lunch." },
          { en: "Early / Late", pt: "Cedo / Tarde", phrase: "I arrived early today." },
          { en: "Every hour", pt: "A cada hora", phrase: "The bus passes every hour." }
        ]},
        { topic: "Cores & Adjetivos", items: [
          { en: "Red / Blue / Green", pt: "Verm./Azul/Verde", phrase: "I like the blue shirt." },
          { en: "Black / White", pt: "Preto / Branco", phrase: "He has a black car." },
          { en: "Big / Small", pt: "Grande / Pequeno", phrase: "That is a big house." },
          { en: "Fast / Slow", pt: "Rápido / Lento", phrase: "This computer is very slow." },
          { en: "Beautiful / Ugly", pt: "Bonito / Feio", phrase: "What a beautiful day!" },
          { en: "Expensive / Cheap", pt: "Caro / Barato", phrase: "This watch was very cheap." },
          { en: "Hot / Cold", pt: "Quente / Frio", phrase: "The coffee is too hot." },
          { en: "Happy / Sad", pt: "Feliz / Triste", phrase: "Why are you so sad?" },
          { en: "New / Old", pt: "Novo / Velho", phrase: "I need a new phone." },
          { en: "Hard / Easy", pt: "Difícil / Fácil", phrase: "This exercise is very easy." }
        ]},
        { topic: "Família", items: [
          { en: "Mother / Father", pt: "Mãe / Pai", phrase: "My mother is a doctor." },
          { en: "Brother / Sister", pt: "Irmão / Irmã", phrase: "I have two sisters." },
          { en: "Grandparents", pt: "Avós", phrase: "I visit my grandparents on Sundays." },
          { en: "Uncle / Aunt", pt: "Tio / Tia", phrase: "My uncle lives in London." },
          { en: "Cousin", pt: "Primo(a)", phrase: "She is my favorite cousin." },
          { en: "Son / Daughter", pt: "Filho / Filha", phrase: "They have one son." },
          { en: "Husband / Wife", pt: "Marido / Esposa", phrase: "My wife is at home." },
          { en: "Nephew / Niece", pt: "Sobrinho / Sobrinha", phrase: "My nephew is very smart." },
          { en: "Parents", pt: "Pais", phrase: "Are your parents here?" },
          { en: "Relatives", pt: "Parentes", phrase: "All my relatives are coming." }
        ]}
      ]
    },
    {
      id: 2, title: "Módulo 2 — Daily Life", subtitle: "Rotinas e Casa", color: "bg-green-500", icon: <Clock />,
      content: [
        { topic: "Rotina da Manhã", items: [
          { en: "Wake up", pt: "Acordar", phrase: "I wake up at 6 AM." },
          { en: "Get up", pt: "Levantar", phrase: "I get up quickly." },
          { en: "Brush teeth", pt: "Escovar dentes", phrase: "I brush my teeth twice a day." },
          { en: "Take a shower", pt: "Tomar banho", phrase: "I take a cold shower." },
          { en: "Get dressed", pt: "Vestir-se", phrase: "I get dressed for work." },
          { en: "Have breakfast", pt: "Tomar café", phrase: "I have breakfast with my family." },
          { en: "Make coffee", pt: "Fazer café", phrase: "I make coffee every morning." },
          { en: "Read the news", pt: "Ler as notícias", phrase: "I read the news on my phone." },
          { en: "Leave home", pt: "Sair de casa", phrase: "I leave home at 8 AM." },
          { en: "Go to work", pt: "Ir trabalhar", phrase: "I go to work by bus." }
        ]},
        { topic: "No Escritório", items: [
          { en: "Meeting", pt: "Reunião", phrase: "I have a meeting at 10." },
          { en: "Email", pt: "E-mail", phrase: "I need to send this email." },
          { en: "Deadline", pt: "Prazo final", phrase: "The deadline is tomorrow." },
          { en: "Report", pt: "Relatório", phrase: "I am writing a report." },
          { en: "Keyboard", pt: "Teclado", phrase: "My keyboard is broken." },
          { en: "Boss", pt: "Chefe", phrase: "My boss is very kind." },
          { en: "Coworker", pt: "Colega", phrase: "I like my coworkers." },
          { en: "Coffee break", pt: "Pausa", phrase: "Let's have a coffee break." },
          { en: "Project", pt: "Projeto", phrase: "This project is important." },
          { en: "Schedule", pt: "Agenda", phrase: "Check your schedule, please." }
        ]},
        { topic: "Tarefas de Casa", items: [
          { en: "Clean the house", pt: "Limpar a casa", phrase: "I clean the house on Fridays." },
          { en: "Do the laundry", pt: "Lavar roupa", phrase: "I do the laundry once a week." },
          { en: "Wash dishes", pt: "Lavar louça", phrase: "It's your turn to wash dishes." },
          { en: "Cook dinner", pt: "Cozinhar jantar", phrase: "I am cooking dinner now." },
          { en: "Sweep the floor", pt: "Varrer o chão", phrase: "Please sweep the floor." },
          { en: "Vacuum", pt: "Aspirar", phrase: "I need to vacuum the rug." },
          { en: "Make the bed", pt: "Arrumar a cama", phrase: "I make the bed every morning." },
          { en: "Take out trash", pt: "Levar lixo", phrase: "Don't forget to take out the trash." },
          { en: "Water plants", pt: "Regar plantas", phrase: "I water the plants daily." },
          { en: "Grocery store", pt: "Mercado", phrase: "I'm going to the grocery store." }
        ]},
        { topic: "Cozinha & Objetos", items: [
          { en: "Fridge", pt: "Geladeira", phrase: "The milk is in the fridge." },
          { en: "Oven", pt: "Forno", phrase: "The chicken is in the oven." },
          { en: "Microwave", pt: "Micro-ondas", phrase: "Heat this in the microwave." },
          { en: "Cupboard", pt: "Armário", phrase: "The plates are in the cupboard." },
          { en: "Sink", pt: "Pia", phrase: "The sink is full of dishes." },
          { en: "Stove", pt: "Fogão", phrase: "Be careful, the stove is hot." },
          { en: "Pot / Pan", pt: "Panela / Frigideira", phrase: "I need a large frying pan." },
          { en: "Glass", pt: "Copo", phrase: "Can I have a glass of water?" },
          { en: "Knife", pt: "Faca", phrase: "This knife is very sharp." },
          { en: "Towel", pt: "Toalha", phrase: "Dry your hands with this towel." }
        ]}
      ]
    },
    {
      id: 3, title: "Módulo 3 — Feelings & Health", subtitle: "Corpo e Emoções", color: "bg-red-500", icon: <Heart />,
      content: [
        { topic: "Emoções", items: [
          { en: "Happy", pt: "Feliz", phrase: "I feel very happy today." },
          { en: "Sad", pt: "Triste", phrase: "She was sad after the movie." },
          { en: "Angry", pt: "Bravo", phrase: "Don't be angry with me." },
          { en: "Excited", pt: "Animado", phrase: "We are excited for the trip." },
          { en: "Nervous", pt: "Nervoso", phrase: "I am nervous about the test." },
          { en: "Bored", pt: "Entediado", phrase: "He is bored at home." },
          { en: "Surprised", pt: "Surpreso", phrase: "I was surprised by the gift." },
          { en: "Tired", pt: "Cansado", phrase: "I'm tired of working so hard." },
          { en: "Hungry", pt: "Fome", phrase: "Are you hungry yet?" },
          { en: "Thirsty", pt: "Sede", phrase: "I'm so thirsty, I need water." }
        ]},
        { topic: "Saúde", items: [
          { en: "Headache", pt: "Dor de cabeça", phrase: "I have a terrible headache." },
          { en: "Cold", pt: "Resfriado", phrase: "He caught a bad cold." },
          { en: "Flu", pt: "Gripe", phrase: "The flu is going around." },
          { en: "Fever", pt: "Febre", phrase: "She has a high fever." },
          { en: "Cough", pt: "Tosse", phrase: "That cough sounds painful." },
          { en: "Backache", pt: "Dor nas costas", phrase: "I have a backache from sitting." },
          { en: "Sore throat", pt: "Dor de garganta", phrase: "My sore throat is getting worse." },
          { en: "Stomach ache", pt: "Dor de estômago", phrase: "I have a stomach ache after lunch." },
          { en: "Allergy", pt: "Alergia", phrase: "Do you have any allergies?" },
          { en: "Pain", pt: "Dor", phrase: "Where is the pain located?" }
        ]},
        { topic: "No Médico", items: [
          { en: "Appointment", pt: "Consulta", phrase: "I have a doctor's appointment." },
          { en: "Prescription", pt: "Receita", phrase: "Here is your prescription." },
          { en: "Symptoms", pt: "Sintomas", phrase: "Describe your symptoms to me." },
          { en: "Pills", pt: "Pílulas", phrase: "Take these pills twice a day." },
          { en: "Check-up", pt: "Check-up", phrase: "I'm here for my annual check-up." },
          { en: "Insurance", pt: "Seguro", phrase: "Do you have health insurance?" },
          { en: "Rest", pt: "Repouso", phrase: "You need plenty of rest." },
          { en: "Medicine", pt: "Remédio", phrase: "Take this medicine after eating." },
          { en: "Emergency", pt: "Emergência", phrase: "This is a medical emergency." },
          { en: "Recovery", pt: "Recuperação", phrase: "I wish you a speedy recovery." }
        ]},
        { topic: "Corpo Humano", items: [
          { en: "Head", pt: "Cabeça", phrase: "Mind your head!" },
          { en: "Shoulders", pt: "Ombros", phrase: "My shoulders feel tense." },
          { en: "Knees", pt: "Joelhos", phrase: "His knees are hurting." },
          { en: "Toes", pt: "Dedos do pé", phrase: "Touch your toes." },
          { en: "Arms", pt: "Braços", phrase: "Open your arms wide." },
          { en: "Legs", pt: "Pernas", phrase: "Walk on your own two legs." },
          { en: "Hands", pt: "Mãos", phrase: "Wash your hands thoroughly." },
          { en: "Feet", pt: "Pés", phrase: "My feet are sore." },
          { en: "Eyes", pt: "Olhos", phrase: "Keep your eyes open." },
          { en: "Mouth", pt: "Boca", phrase: "Don't talk with your mouth full." }
        ]}
      ]
    },
    {
      id: 4, title: "Módulo 4 — Food & Drink", subtitle: "Restaurante e Sabores", color: "bg-orange-500", icon: <Utensils />,
      content: [
        { topic: "Pedidos", items: [
          { en: "I'd like", pt: "Eu gostaria", phrase: "I'd like a hamburger, please." },
          { en: "For here or to go", pt: "Para comer ou levar", phrase: "Is that for here or to go?" },
          { en: "Menu", pt: "Cardápio", phrase: "Can I see the menu?" },
          { en: "Order", pt: "Pedir/Pedido", phrase: "Are you ready to order?" },
          { en: "Rare / Well-done", pt: "Mal / Bem passado", phrase: "I want my steak well-done." },
          { en: "Extra cheese", pt: "Queijo extra", phrase: "Can I have extra cheese?" },
          { en: "No onions", pt: "Sem cebola", phrase: "I'd like a pizza with no onions." },
          { en: "Salt", pt: "Sal", phrase: "Pass the salt, please." },
          { en: "Pepper", pt: "Pimenta", phrase: "I love black pepper on eggs." },
          { en: "Sugar", pt: "Açúcar", phrase: "Do you take sugar in coffee?" }
        ]},
        { topic: "Frutas/Veg", items: [
          { en: "Apple", pt: "Maçã", phrase: "An apple a day keeps the doctor away." },
          { en: "Banana", pt: "Banana", phrase: "Bananas are high in potassium." },
          { en: "Strawberry", pt: "Morango", phrase: "I love strawberry ice cream." },
          { en: "Potato", pt: "Batata", phrase: "Boil the potatoes for 20 minutes." },
          { en: "Tomato", pt: "Tomate", phrase: "Tomatoes are technically fruit." },
          { en: "Onion", pt: "Cebola", phrase: "Cutting onions makes me cry." },
          { en: "Garlic", pt: "Alho", phrase: "Add two cloves of garlic." },
          { en: "Lettuce", pt: "Alface", phrase: "Wash the lettuce for the salad." },
          { en: "Carrot", pt: "Cenoura", phrase: "Carrots are good for your eyes." },
          { en: "Grape", pt: "Uva", phrase: "Would you like some grapes?" }
        ]},
        { topic: "Carnes/Bebidas", items: [
          { en: "Chicken", pt: "Frango", phrase: "Grilled chicken is healthy." },
          { en: "Beef", pt: "Carne bovina", phrase: "I prefer beef over pork." },
          { en: "Fish", pt: "Peixe", phrase: "We eat fish on Fridays." },
          { en: "Water", pt: "Água", phrase: "Sparkling or still water?" },
          { en: "Juice", pt: "Suco", phrase: "Orange juice is refreshing." },
          { en: "Soda", pt: "Refrigerante", phrase: "I don't drink much soda." },
          { en: "Beer", pt: "Cerveja", phrase: "A cold beer sounds great." },
          { en: "Wine", pt: "Vinho", phrase: "Red wine goes with meat." },
          { en: "Coffee", pt: "Café", phrase: "I can't start my day without coffee." },
          { en: "Tea", pt: "Chá", phrase: "Would you like a cup of tea?" }
        ]},
        { topic: "Pagamento", items: [
          { en: "Check / Bill", pt: "Conta", phrase: "Can we have the check, please?" },
          { en: "Cash", pt: "Dinheiro vivo", phrase: "I only have cash on me." },
          { en: "Card", pt: "Cartão", phrase: "Do you accept credit cards?" },
          { en: "Receipt", pt: "Recibo", phrase: "Would you like your receipt?" },
          { en: "Split the bill", pt: "Dividir a conta", phrase: "Let's split the bill evenly." },
          { en: "Tip", pt: "Gorjeta", phrase: "Don't forget to leave a tip." },
          { en: "Service charge", pt: "Taxa de serviço", phrase: "Is service charge included?" },
          { en: "Change", pt: "Troco", phrase: "Keep the change." },
          { en: "Price", pt: "Preço", phrase: "What's the price of this dish?" },
          { en: "Discount", pt: "Desconto", phrase: "Do you have any discounts today?" }
        ]}
      ]
    },
    {
      id: 5, title: "Módulo 5 — Travel", subtitle: "Aeroporto e Viagem", color: "bg-cyan-500", icon: <Plane />,
      content: [
        { topic: "Check-in", items: [
          { en: "Passport", pt: "Passaporte", phrase: "Please show your passport." },
          { en: "Ticket", pt: "Passagem", phrase: "I have my ticket on my phone." },
          { en: "Boarding pass", pt: "Cartão de embarque", phrase: "Here is your boarding pass." },
          { en: "Luggage", pt: "Bagagem", phrase: "Do you have any luggage to check?" },
          { en: "Carry-on", pt: "Mala de mão", phrase: "Is this bag a carry-on?" },
          { en: "Window seat", pt: "Assento na janela", phrase: "I prefer a window seat." },
          { en: "Aisle seat", pt: "Assento no corredor", phrase: "An aisle seat is better for me." },
          { en: "Gate", pt: "Portão", phrase: "Your flight departs from Gate 4." },
          { en: "Delay", pt: "Atraso", phrase: "The flight has a 1-hour delay." },
          { en: "Direct flight", pt: "Voo direto", phrase: "Is it a direct flight to NYC?" }
        ]},
        { topic: "Segurança", items: [
          { en: "Liquids", pt: "Líquidos", phrase: "No liquids over 100ml allowed." },
          { en: "Belt", pt: "Cinto", phrase: "Please remove your belt." },
          { en: "Shoes", pt: "Sapatos", phrase: "Take off your shoes, please." },
          { en: "Laptop", pt: "Laptop", phrase: "Put your laptop in a separate bin." },
          { en: "Scan", pt: "Escanear", phrase: "Walk through the scan now." },
          { en: "Metal detector", pt: "Detector de metais", phrase: "The metal detector went off." },
          { en: "Customs", pt: "Alfândega", phrase: "Go through customs after landing." },
          { en: "Visa", pt: "Visto", phrase: "You need a visa to enter this country." },
          { en: "Declaration", pt: "Declaração", phrase: "Do you have anything to declare?" },
          { en: "Officer", pt: "Agente/Oficial", phrase: "The immigration officer was polite." }
        ]},
        { topic: "No Avião", items: [
          { en: "Seatbelt", pt: "Cinto de segurança", phrase: "Fasten your seatbelt, please." },
          { en: "Blanket", pt: "Cobertor", phrase: "Can I get a blanket?" },
          { en: "Pillow", pt: "Travesseiro", phrase: "I need another pillow." },
          { en: "Overhead bin", pt: "Compartimento superior", phrase: "Put your bag in the overhead bin." },
          { en: "Headphones", pt: "Fones de ouvido", phrase: "Plug in your headphones here." },
          { en: "Flight attendant", pt: "Comissário(a)", phrase: "Ask the flight attendant for water." },
          { en: "Takeoff", pt: "Decolagem", phrase: "The takeoff was very smooth." },
          { en: "Landing", pt: "Pouso", phrase: "We are preparing for landing." },
          { en: "Oxygen mask", pt: "Máscara de oxigênio", phrase: "The oxygen mask will drop down." },
          { en: "Turbulence", pt: "Turbulência", phrase: "Expect some light turbulence." }
        ]},
        { topic: "Hotel", items: [
          { en: "Check-in", pt: "Entrada", phrase: "What time is check-in?" },
          { en: "Check-out", pt: "Saída", phrase: "We need to check out by 11 AM." },
          { en: "Room service", pt: "Serviço de quarto", phrase: "Let's order room service." },
          { en: "Key card", pt: "Cartão chave", phrase: "I lost my key card." },
          { en: "Breakfast included", pt: "Café da manhã incluso", phrase: "Is breakfast included in the price?" },
          { en: "Wi-Fi", pt: "Wi-Fi", phrase: "What is the Wi-Fi password?" },
          { en: "Towels", pt: "Toalhas", phrase: "Can we have fresh towels?" },
          { en: "Extra bed", pt: "Cama extra", phrase: "We requested an extra bed." },
          { en: "Elevator", pt: "Elevador", phrase: "The elevator is on the right." },
          { en: "Receptionist", pt: "Recepcionista", phrase: "Speak to the receptionist about it." }
        ]}
      ]
    },
    {
      id: 6, title: "Módulo 6 — Shopping", subtitle: "Roupas e Preços", color: "bg-yellow-600", icon: <ShoppingBag />,
      content: [
        { topic: "Tamanhos", items: [
          { en: "Small", pt: "Pequeno", phrase: "This shirt is a small." },
          { en: "Medium", pt: "Médio", phrase: "I usually wear a medium." },
          { en: "Large", pt: "Grande", phrase: "Do you have this in large?" },
          { en: "Extra large", pt: "Extra grande", phrase: "I need an extra large size." },
          { en: "Too tight", pt: "Muito apertado", phrase: "These jeans are too tight." },
          { en: "Too loose", pt: "Muito folgado", phrase: "The jacket is too loose." },
          { en: "Fit", pt: "Servir/Caber", phrase: "Does it fit you well?" },
          { en: "Size", pt: "Tamanho", phrase: "What's your size?" },
          { en: "Length", pt: "Comprimento", phrase: "The length is perfect." },
          { en: "Width", pt: "Largura", phrase: "Check the width of the pants." }
        ]},
        { topic: "Preços", items: [
          { en: "Expensive", pt: "Caro", phrase: "That car is way too expensive." },
          { en: "Cheap", pt: "Barato", phrase: "This bag was very cheap." },
          { en: "Affordable", pt: "Acessível", phrase: "This brand is quite affordable." },
          { en: "Price tag", pt: "Etiqueta de preço", phrase: "Where is the price tag?" },
          { en: "Total", pt: "Total", phrase: "The total is fifty dollars." },
          { en: "Change", pt: "Troco", phrase: "Here is your change." },
          { en: "Tax", pt: "Imposto", phrase: "Is tax included in the price?" },
          { en: "Currency", pt: "Moeda", phrase: "The local currency is the Dollar." },
          { en: "Cash", pt: "Dinheiro vivo", phrase: "I'll pay with cash." },
          { en: "Card", pt: "Cartão", phrase: "Insert your card now." }
        ]},
        { topic: "Provador", items: [
          { en: "Where is it?", pt: "Onde fica?", phrase: "Where is the fitting room?" },
          { en: "Try it on", pt: "Experimentar", phrase: "Can I try this on?" },
          { en: "Changing room", pt: "Provador", phrase: "Go to the changing room." },
          { en: "Mirror", pt: "Espelho", phrase: "Look in the mirror." },
          { en: "Fits well", pt: "Cai bem", phrase: "It fits you very well." },
          { en: "Looks good", pt: "Parece bom", phrase: "That color looks good on you." },
          { en: "Wrong size", pt: "Tamanho errado", phrase: "This is the wrong size." },
          { en: "Color", pt: "Cor", phrase: "I want another color." },
          { en: "Exchange", pt: "Troca", phrase: "I'd like to exchange this." },
          { en: "Return", pt: "Devolução", phrase: "Can I return this item?" }
        ]},
        { topic: "Promoção", items: [
          { en: "On sale", pt: "Em promoção", phrase: "These items are on sale." },
          { en: "Buy one get one", pt: "Compre um leve outro", phrase: "It's a buy one get one free deal." },
          { en: "Clearance", pt: "Liquidação", phrase: "The clearance section is over there." },
          { en: "Discount", pt: "Desconto", phrase: "I have a 20% discount coupon." },
          { en: "Coupon", pt: "Cupom", phrase: "Enter the coupon code." },
          { en: "Best deal", pt: "Melhor negócio", phrase: "This is the best deal today." },
          { en: "Offer", pt: "Oferta", phrase: "Take advantage of this offer." },
          { en: "Special price", pt: "Preço especial", phrase: "Only today at a special price." },
          { en: "Half price", pt: "Metade do preço", phrase: "Everything is half price." },
          { en: "Last chance", pt: "Última chance", phrase: "It's your last chance to buy." }
        ]}
      ]
    },
    {
      id: 7, title: "Módulo 7 — Career", subtitle: "Profissão e Carreira", color: "bg-indigo-600", icon: <Briefcase />,
      content: [
        { topic: "Entrevista", items: [
          { en: "Tell me about yourself", pt: "Fale sobre você", phrase: "Tell me about yourself and your goals." },
          { en: "Experience", pt: "Experiência", phrase: "I have 5 years of experience." },
          { en: "Goal", pt: "Objetivo", phrase: "What is your main professional goal?" },
          { en: "Resume", pt: "Currículo", phrase: "Your resume is very impressive." },
          { en: "Strengths", pt: "Pontos fortes", phrase: "What are your key strengths?" },
          { en: "Weaknesses", pt: "Pontos fracos", phrase: "Tell me about your weaknesses." },
          { en: "Background", pt: "Histórico", phrase: "My background is in finance." },
          { en: "Hired", pt: "Contratado", phrase: "You are hired!" },
          { en: "Job offer", pt: "Oferta de emprego", phrase: "I received a great job offer." },
          { en: "Interview", pt: "Entrevista", phrase: "The interview went really well." }
        ]},
        { topic: "Salário", items: [
          { en: "Monthly", pt: "Mensal", phrase: "The salary is paid monthly." },
          { en: "Yearly", pt: "Anual", phrase: "What is the yearly salary?" },
          { en: "Bonus", pt: "Bônus", phrase: "We receive a performance bonus." },
          { en: "Benefits", pt: "Benefícios", phrase: "The company offers great benefits." },
          { en: "Overtime", pt: "Hora extra", phrase: "I'm working overtime this week." },
          { en: "Raise", pt: "Aumento", phrase: "I asked my boss for a raise." },
          { en: "Net income", pt: "Salário líquido", phrase: "What is my net income?" },
          { en: "Gross income", pt: "Salário bruto", phrase: "The gross income is higher." },
          { en: "Commission", pt: "Comissão", phrase: "I work on commission." },
          { en: "Taxes", pt: "Impostos", phrase: "Taxes are deducted automatically." }
        ]},
        { topic: "Habilidades", items: [
          { en: "Teamwork", pt: "Trabalho em equipe", phrase: "I am excellent at teamwork." },
          { en: "Communication", pt: "Comunicação", phrase: "Communication is essential here." },
          { en: "Leadership", pt: "Liderança", phrase: "She has strong leadership skills." },
          { en: "Problem solving", pt: "Resolução de probl.", phrase: "I enjoy problem solving." },
          { en: "Creative", pt: "Criativo", phrase: "We need a creative designer." },
          { en: "Organized", pt: "Organizado", phrase: "I am a very organized person." },
          { en: "Fluent", pt: "Fluente", phrase: "He is fluent in three languages." },
          { en: "Software", pt: "Software", phrase: "I know how to use this software." },
          { en: "Punctuality", pt: "Pontualidade", phrase: "Punctuality is very important." },
          { en: "Reliable", pt: "Confiável", phrase: "He is a very reliable employee." }
        ]},
        { topic: "Promoção", items: [
          { en: "Manager", pt: "Gerente", phrase: "He was promoted to manager." },
          { en: "Position", pt: "Cargo/Posição", phrase: "I applied for a new position." },
          { en: "Career path", pt: "Plano de carreira", phrase: "What is the career path here?" },
          { en: "Resignation", pt: "Demissão (pedida)", phrase: "He handed in his resignation." },
          { en: "Fired", pt: "Demitido", phrase: "He was fired yesterday." },
          { en: "Retired", pt: "Aposentado", phrase: "My father is retired now." },
          { en: "Internship", pt: "Estágio", phrase: "I started an internship there." },
          { en: "Training", pt: "Treinamento", phrase: "The training lasts two weeks." },
          { en: "Company", pt: "Empresa", phrase: "I work for a global company." },
          { en: "Office", pt: "Escritório", phrase: "Meet me at the office." }
        ]}
      ]
    },
    {
      id: 8, title: "Módulo 8 — Technology", subtitle: "Internet e Gadgets", color: "bg-slate-700", icon: <Cpu />,
      content: [
        { topic: "Hardware", items: [
          { en: "Laptop", pt: "Laptop", phrase: "My laptop is very light." },
          { en: "Desktop", pt: "Computador de mesa", phrase: "I have a desktop at home." },
          { en: "Mouse", pt: "Mouse", phrase: "The mouse battery is low." },
          { en: "Keyboard", pt: "Teclado", phrase: "I need a silent keyboard." },
          { en: "Screen", pt: "Tela", phrase: "The screen resolution is great." },
          { en: "Printer", pt: "Impressora", phrase: "The printer ran out of ink." },
          { en: "Charger", pt: "Carregador", phrase: "Where is my phone charger?" },
          { en: "Battery", pt: "Bateria", phrase: "The battery lasts 10 hours." },
          { en: "Hard drive", pt: "Disco rígido", phrase: "The hard drive is full." },
          { en: "Router", pt: "Roteador", phrase: "Restart the router, please." }
        ]},
        { topic: "Software", items: [
          { en: "App", pt: "Aplicativo", phrase: "Download the app now." },
          { en: "Update", pt: "Atualização", phrase: "There is a software update." },
          { en: "Bug", pt: "Erro de software", phrase: "The developer fixed the bug." },
          { en: "Download", pt: "Baixar", phrase: "Don't download suspicious files." },
          { en: "Install", pt: "Instalar", phrase: "Install the program on your PC." },
          { en: "Settings", pt: "Configurações", phrase: "Go to the settings menu." },
          { en: "Password", pt: "Senha", phrase: "Never share your password." },
          { en: "Username", pt: "Nome de usuário", phrase: "Enter your username." },
          { en: "File", pt: "Arquivo", phrase: "Save the file as a PDF." },
          { en: "Folder", pt: "Pasta", phrase: "Put it in the projects folder." }
        ]},
        { topic: "Redes Sociais", items: [
          { en: "Post", pt: "Postagem", phrase: "I'll share a post tomorrow." },
          { en: "Like", pt: "Curtir", phrase: "Give this photo a like." },
          { en: "Share", pt: "Compartilhar", phrase: "Please share this video." },
          { en: "Comment", pt: "Comentário", phrase: "Write a comment below." },
          { en: "Follow", pt: "Seguir", phrase: "Follow me for more tips." },
          { en: "Profile", pt: "Perfil", phrase: "Update your profile photo." },
          { en: "Notification", pt: "Notificação", phrase: "I turned off notifications." },
          { en: "Direct message", pt: "Mensagem direta", phrase: "Send me a DM later." },
          { en: "Story", pt: "Story", phrase: "Check out my new story." },
          { en: "Trending", pt: "Tendência", phrase: "The topic is trending now." }
        ]},
        { topic: "Falhas", items: [
          { en: "Broken", pt: "Quebrado", phrase: "The screen is broken." },
          { en: "Slow", pt: "Lento", phrase: "My internet is very slow." },
          { en: "Offline", pt: "Desconectado", phrase: "The server is offline." },
          { en: "Error", pt: "Erro", phrase: "An error occurred." },
          { en: "Crash", pt: "Travar", phrase: "The system just crashed." },
          { en: "Virus", pt: "Vírus", phrase: "The computer has a virus." },
          { en: "Hack", pt: "Hackear", phrase: "His account was hacked." },
          { en: "Signal", pt: "Sinal", phrase: "The Wi-Fi signal is weak." },
          { en: "Loading", pt: "Carregando", phrase: "The video is still loading." },
          { en: "Restart", pt: "Reiniciar", phrase: "Try to restart your device." }
        ]}
      ]
    },
    {
      id: 9, title: "Módulo 9 — Grammar: Present", subtitle: "Tudo no Presente", color: "bg-emerald-600", icon: <Languages />,
      content: [
        { topic: "Simple Present", items: [
          { en: "I work", pt: "Eu trabalho", phrase: "I work in an office." },
          { en: "He works", pt: "Ele trabalha", phrase: "He works at a bank." },
          { en: "Do you?", pt: "Você...?", phrase: "Do you like coffee?" },
          { en: "She doesn't", pt: "Ela não...", phrase: "She doesn't speak French." },
          { en: "Usually", pt: "Normalmente", phrase: "I usually wake up at 7." },
          { en: "Always", pt: "Sempre", phrase: "It always rains here." },
          { en: "Never", pt: "Nunca", phrase: "I never eat meat." },
          { en: "Often", pt: "Frequentemente", phrase: "He often goes running." },
          { en: "Rarely", pt: "Raramente", phrase: "We rarely go out." },
          { en: "Every day", pt: "Todo dia", phrase: "I study every day." }
        ]},
        { topic: "Continuous", items: [
          { en: "I am eating", pt: "Estou comendo", phrase: "I am eating lunch now." },
          { en: "What are you doing?", pt: "O que está fazendo?", phrase: "Hey, what are you doing?" },
          { en: "He is playing", pt: "Ele está jogando", phrase: "He is playing soccer." },
          { en: "It is raining", pt: "Está chovendo", phrase: "It is raining outside." },
          { en: "Not now", pt: "Agora não", phrase: "I'm not working now." },
          { en: "Right now", pt: "Neste momento", phrase: "Call me right now." },
          { en: "Currently", pt: "Atualmente", phrase: "I'm currently living in NYC." },
          { en: "Listening", pt: "Ouvindo", phrase: "Are you listening to me?" },
          { en: "Watching", pt: "Assistindo", phrase: "We are watching a movie." },
          { en: "Coming", pt: "Vindo", phrase: "They are coming to lunch." }
        ]},
        { topic: "Auxiliares", items: [
          { en: "Do", pt: "Do (Auxiliar)", phrase: "Do you play guitar?" },
          { en: "Does", pt: "Does (Auxiliar)", phrase: "Does he play tennis?" },
          { en: "Am", pt: "Sou/Estou", phrase: "I am a student." },
          { en: "Is", pt: "É/Está", phrase: "He is my friend." },
          { en: "Are", pt: "Somos/Estão", phrase: "They are happy." },
          { en: "Can", pt: "Pode/Consegue", phrase: "I can help you." },
          { en: "Must", pt: "Deve", phrase: "You must go now." },
          { en: "Should", pt: "Deveria", phrase: "You should rest." },
          { en: "Have", pt: "Tenho", phrase: "I have a car." },
          { en: "Has", pt: "Tem", phrase: "She has a dog." }
        ]},
        { topic: "Negativas", items: [
          { en: "Don't", pt: "Não (Don't)", phrase: "I don't like tea." },
          { en: "Doesn't", pt: "Não (Doesn't)", phrase: "He doesn't like milk." },
          { en: "Isn't", pt: "Não é/está", phrase: "It isn't cold today." },
          { en: "Aren't", pt: "Não são/estão", phrase: "We aren't ready." },
          { en: "I'm not", pt: "Eu não sou/estou", phrase: "I'm not tired." },
          { en: "Never", pt: "Nunca", phrase: "I'll never forget it." },
          { en: "Nobody", pt: "Ninguém", phrase: "Nobody knows the answer." },
          { en: "Nowhere", pt: "Lugar nenhum", phrase: "I'm going nowhere." },
          { en: "Nothing", pt: "Nada", phrase: "There is nothing here." },
          { en: "Neither", pt: "Nem um nem outro", phrase: "Neither of them came." }
        ]}
      ]
    },
    {
      id: 10, title: "Módulo 10 — Grammar: Past", subtitle: "Ontem e Antes", color: "bg-amber-600", icon: <Languages />,
      content: [
        { topic: "Simple Past", items: [
          { en: "Worked", pt: "Trabalhou", phrase: "I worked all day." },
          { en: "Went", pt: "Foi", phrase: "He went home." },
          { en: "Saw", pt: "Viu", phrase: "I saw a great movie." },
          { en: "Did", pt: "Fez", phrase: "Did you do it?" },
          { en: "Was", pt: "Era/Estava", phrase: "She was my teacher." },
          { en: "Were", pt: "Eram/Estavam", phrase: "They were at the park." },
          { en: "Had", pt: "Tinha", phrase: "I had a bike." },
          { en: "Came", pt: "Veio", phrase: "The bus came late." },
          { en: "Thought", pt: "Pensou", phrase: "I thought so." },
          { en: "Left", pt: "Partiu/Saiu", phrase: "The train left at six." }
        ]},
        { topic: "Continuous", items: [
          { en: "I was sleeping", pt: "Estava dormindo", phrase: "I was sleeping at ten." },
          { en: "They were talking", pt: "Estavam conversando", phrase: "They were talking loudly." },
          { en: "What was happening?", pt: "O que estava acontec.?", phrase: "What was happening there?" },
          { en: "While", pt: "Enquanto", phrase: "While I was cooking..." },
          { en: "When", pt: "Quando", phrase: "When she arrived..." },
          { en: "During", pt: "Durante", phrase: "During the flight..." },
          { en: "All night", pt: "A noite toda", phrase: "It rained all night." },
          { en: "Yesterday evening", pt: "Ontem à noite", phrase: "I saw him yesterday evening." },
          { en: "Raining", pt: "Chovendo", phrase: "It was raining hard." },
          { en: "Studying", pt: "Estudando", phrase: "We were studying together." }
        ]},
        { topic: "Irregulares", items: [
          { en: "Go-Went", pt: "Ir-Foi", phrase: "We went to Paris." },
          { en: "See-Saw", pt: "Ver-Viu", phrase: "I saw her last week." },
          { en: "Buy-Bought", pt: "Comprar-Comprou", phrase: "He bought a new car." },
          { en: "Take-Took", pt: "Pegar-Pegou", phrase: "She took my pen." },
          { en: "Eat-Ate", pt: "Comer-Comeu", phrase: "I ate an apple." },
          { en: "Drink-Drank", pt: "Beber-Bebeu", phrase: "We drank orange juice." },
          { en: "Give-Gave", pt: "Dar-Deu", phrase: "He gave me a book." },
          { en: "Tell-Told", pt: "Contar-Contou", phrase: "I told her the truth." },
          { en: "Know-Knew", pt: "Saber-Soube", phrase: "I knew it was you." },
          { en: "Make-Made", pt: "Fazer-Fez", phrase: "My mother made a cake." }
        ]},
        { topic: "Used To", items: [
          { en: "I used to play", pt: "Eu costumava jogar", phrase: "I used to play soccer." },
          { en: "We didn't use to", pt: "Não costumávamos", phrase: "We didn't use to like it." },
          { en: "Did you use to?", pt: "Você costumava?", phrase: "Did you use to live here?" },
          { en: "Past habit", pt: "Hábito passado", phrase: "It was a past habit." },
          { en: "No longer", pt: "Não mais", phrase: "I no longer smoke." },
          { en: "Before", pt: "Antes", phrase: "I didn't know that before." },
          { en: "When I was a child", pt: "Quando criança", phrase: "When I was a child..." },
          { en: "Often", pt: "Muitas vezes", phrase: "I often went there." },
          { en: "Always", pt: "Sempre", phrase: "She always helped me." },
          { en: "Used to be", pt: "Costumava ser", phrase: "He used to be my friend." }
        ]}
      ]
    },
    {
      id: 11, title: "Módulo 11 — Grammar: Future", subtitle: "Amanhã e Planos", color: "bg-teal-500", icon: <Languages />,
      content: [
        { topic: "Will", items: [
          { en: "I'll go", pt: "Eu irei", phrase: "I'll go with you." },
          { en: "It will rain", pt: "Vai chover", phrase: "I think it will rain." },
          { en: "Will you?", pt: "Você irá?", phrase: "Will you help me?" },
          { en: "Won't", pt: "Não irei", phrase: "I won't tell anyone." },
          { en: "Promise", pt: "Promessa", phrase: "I promise I'll be there." },
          { en: "Decision", pt: "Decisão", phrase: "It's a quick decision." },
          { en: "Prediction", pt: "Previsão", phrase: "What is your prediction?" },
          { en: "Future", pt: "Futuro", phrase: "In the near future." },
          { en: "Later", pt: "Mais tarde", phrase: "See you later." },
          { en: "Tomorrow", pt: "Amanhã", phrase: "I'll see you tomorrow." }
        ]},
        { topic: "Going To", items: [
          { en: "I'm going to travel", pt: "Vou viajar (Plano)", phrase: "I'm going to travel." },
          { en: "Are you going to?", pt: "Você vai?", phrase: "Are you going to eat?" },
          { en: "Planning", pt: "Planejando", phrase: "We are planning a trip." },
          { en: "Intent", pt: "Intenção", phrase: "What is your intent?" },
          { en: "Near future", pt: "Futuro próximo", phrase: "In the near future..." },
          { en: "Evening", pt: "Noite", phrase: "This evening..." },
          { en: "Next week", pt: "Semana que vem", phrase: "I'll be busy next week." },
          { en: "Soon", pt: "Em breve", phrase: "See you soon." },
          { en: "Ready to", pt: "Pronto para", phrase: "I'm ready to go." },
          { en: "About to", pt: "Prestes a", phrase: "I'm about to leave." }
        ]},
        { topic: "Continuous", items: [
          { en: "Will be working", pt: "Estarei trabalhando", phrase: "I will be working then." },
          { en: "Will be sleeping", pt: "Estarei dormindo", phrase: "I will be sleeping soon." },
          { en: "This time tomorrow", pt: "Nesta hora amanhã", phrase: "This time tomorrow..." },
          { en: "Soon", pt: "Em breve", phrase: "I'll be back soon." },
          { en: "Next year", pt: "Ano que vem", phrase: "Next year I'll be 20." },
          { en: "Meeting", pt: "Reunião", phrase: "I'll be meeting him." },
          { en: "Arriving", pt: "Chegando", phrase: "I'll be arriving at six." },
          { en: "Staying", pt: "Ficando", phrase: "Where will you be staying?" },
          { en: "Doing", pt: "Fazendo", phrase: "What will you be doing?" },
          { en: "Happening", pt: "Acontecendo", phrase: "It will be happening." }
        ]},
        { topic: "Incertezas", items: [
          { en: "Maybe", pt: "Talvez", phrase: "Maybe he will come." },
          { en: "Perhaps", pt: "Talvez (Formal)", phrase: "Perhaps we can help." },
          { en: "Probably", pt: "Provavelmente", phrase: "He will probably win." },
          { en: "Might", pt: "Pode ser que", phrase: "It might rain tonight." },
          { en: "Hope", pt: "Espero", phrase: "I hope you are right." },
          { en: "Think", pt: "Acho", phrase: "I think he is busy." },
          { en: "Guess", pt: "Imagino", phrase: "I guess so." },
          { en: "Expect", pt: "Espero (Exp.)", phrase: "I expect him soon." },
          { en: "Assume", pt: "Assumo", phrase: "I assume you are ready." },
          { en: "Wonder", pt: "Me pergunto", phrase: "I wonder if he knows." }
        ]}
      ]
    },
    {
      id: 12, title: "Módulo 12 — Modal Verbs", subtitle: "Pode, Deve e Poderia", color: "bg-violet-600", icon: <Zap />,
      content: [
        { topic: "Can/Could", items: [
          { en: "I can", pt: "Eu posso/consigo", phrase: "I can swim well." },
          { en: "I could", pt: "Eu podia/conseguia", phrase: "I could run fast." },
          { en: "Can you?", pt: "Você pode?", phrase: "Can you help me?" },
          { en: "Ability", pt: "Habilidade", phrase: "It shows ability." },
          { en: "Possibility", pt: "Possibilidade", phrase: "It is a possibility." },
          { en: "Request", pt: "Pedido", phrase: "Can I make a request?" },
          { en: "Permission", pt: "Permissão", phrase: "Can I go outside?" },
          { en: "Past ability", pt: "Habilidade pass.", phrase: "He could speak French." },
          { en: "Polite", pt: "Polido/Educa.", phrase: "Could you help me?" },
          { en: "Help", pt: "Ajuda", phrase: "How can I help you?" }
        ]},
        { topic: "Must/Have To", items: [
          { en: "You must", pt: "Você deve (Obri.)", phrase: "You must stop now." },
          { en: "I have to", pt: "Eu tenho que", phrase: "I have to work." },
          { en: "Obligation", pt: "Obrigação", phrase: "It is an obligation." },
          { en: "Necessity", pt: "Necessidade", phrase: "Water is a necessity." },
          { en: "Law", pt: "Lei", phrase: "It is against the law." },
          { en: "Rule", pt: "Regra", phrase: "Follow the rule." },
          { en: "Requirement", pt: "Requisito", phrase: "It's a requirement." },
          { en: "Prohibited", pt: "Proibido", phrase: "Smoking is prohibited." },
          { en: "Forbidden", pt: "Proibido (Forte)", phrase: "It is forbidden." },
          { en: "Strong advice", pt: "Conselho forte", phrase: "You must see it!" }
        ]},
        { topic: "Should", items: [
          { en: "You should", pt: "Você deveria", phrase: "You should study more." },
          { en: "I shouldn't", pt: "Eu não deveria", phrase: "I shouldn't say that." },
          { en: "Advice", pt: "Conselho", phrase: "Give me some advice." },
          { en: "Suggestion", pt: "Sugestão", phrase: "I have a suggestion." },
          { en: "Opinion", pt: "Opinião", phrase: "In my opinion..." },
          { en: "Better", pt: "Melhor", phrase: "You'd better go." },
          { en: "Ought to", pt: "Deveria (Formal)", phrase: "You ought to know." },
          { en: "Recommendation", pt: "Recomendação", phrase: "My recommendation is..." },
          { en: "Idea", pt: "Ideia", phrase: "It is a good idea." },
          { en: "Thought", pt: "Pensamento", phrase: "Just a thought." }
        ]},
        { topic: "May/Might", items: [
          { en: "It may", pt: "Pode ser (Prob.)", phrase: "It may be true." },
          { en: "It might", pt: "Pode ser (Pouca)", phrase: "It might rain." },
          { en: "Permission", pt: "Permissão", phrase: "May I come in?" },
          { en: "Formal", pt: "Formal", phrase: "It's very formal." },
          { en: "Possibility", pt: "Possibilidade", phrase: "There is a possibility." },
          { en: "Low chance", pt: "Baixa chance", phrase: "There is a low chance." },
          { en: "Future", pt: "Futuro", phrase: "In the future..." },
          { en: "Remote", pt: "Remoto/Longo", phrase: "A remote chance." },
          { en: "Request", pt: "Pedido", phrase: "May I ask something?" },
          { en: "Chance", pt: "Chance", phrase: "Give him a chance." }
        ]}
      ]
    },
    {
      id: 13, title: "Módulo 13 — Conversations", subtitle: "Diálogos Reais", color: "bg-pink-600", icon: <MessageCircle />,
      content: [
        { topic: "Apresentação", items: [
          { en: "My name is", pt: "Meu nome é", phrase: "My name is John." },
          { en: "I am from", pt: "Eu sou de", phrase: "I am from Brazil." },
          { en: "I work at", pt: "Eu trabalho na", phrase: "I work at a bank." },
          { en: "Nice to meet you", pt: "Prazer em conhecer", phrase: "Nice to meet you too." },
          { en: "Please call me", pt: "Pode me chamar de", phrase: "Please call me Ben." },
          { en: "Self-intro", pt: "Auto-apresentação", phrase: "Can I do a self-intro?" },
          { en: "Age", pt: "Idade", phrase: "I am 20 years old." },
          { en: "City", pt: "Cidade", phrase: "I live in a big city." },
          { en: "Hobby", pt: "Hobby", phrase: "My hobby is music." },
          { en: "Family", pt: "Família", phrase: "Tell me about your family." }
        ]},
        { topic: "Socialização", items: [
          { en: "How's it going?", pt: "Como vai?", phrase: "How's it going, buddy?" },
          { en: "What's up?", pt: "E aí?", phrase: "Not much, what's up?" },
          { en: "Fine thanks", pt: "Bem, obrigado", phrase: "I'm fine, thanks." },
          { en: "And you?", pt: "E você?", phrase: "I'm good, and you?" },
          { en: "By the way", pt: "A propósito", phrase: "By the way, I saw him." },
          { en: "Nice weather", pt: "Tempo bom", phrase: "Nice weather today." },
          { en: "Busy lately", pt: "Ocupado ultim.", phrase: "I've been busy lately." },
          { en: "See you", pt: "A gente se vê", phrase: "See you around." },
          { en: "Take care", pt: "Cuide-se", phrase: "Bye, take care." },
          { en: "Long time", pt: "Faz muito tempo", phrase: "Long time no see." }
        ]},
        { topic: "Opiniões", items: [
          { en: "I think", pt: "Eu acho", phrase: "I think it's a good idea." },
          { en: "I believe", pt: "Eu acredito", phrase: "I believe in you." },
          { en: "In my opinion", pt: "Na minha opinião", phrase: "In my opinion..." },
          { en: "I agree", pt: "Eu concordo", phrase: "I totally agree." },
          { en: "I disagree", pt: "Eu discordo", phrase: "I'm sorry, I disagree." },
          { en: "Absolutely", pt: "Absolutamente", phrase: "You're absolutely right." },
          { en: "Maybe", pt: "Talvez", phrase: "Maybe next time." },
          { en: "I'm not sure", pt: "Não tenho certeza", phrase: "I'm not sure about it." },
          { en: "Totally", pt: "Totalmente", phrase: "I totally get it." },
          { en: "Exactly", pt: "Exatamente", phrase: "Exactly my point." }
        ]},
        { topic: "Concordar", items: [
          { en: "Exactly", pt: "Exatamente", phrase: "That is exactly it." },
          { en: "For sure", pt: "Com certeza", phrase: "Yes, for sure." },
          { en: "Me too", pt: "Eu também", phrase: "I like it, me too." },
          { en: "So do I", pt: "Eu também (So)", phrase: "I agree, so do I." },
          { en: "Neither do I", pt: "Nem eu", phrase: "I don't like it, neither do I." },
          { en: "I guess so", pt: "Eu acho que sim", phrase: "Will it rain? I guess so." },
          { en: "You're right", pt: "Você está certo", phrase: "I think you're right." },
          { en: "Agreed", pt: "Acordado", phrase: "Agreed! Let's do it." },
          { en: "Indeed", pt: "De fato", phrase: "Yes, indeed." },
          { en: "Definitely", pt: "Definitivamente", phrase: "Definitely yes." }
        ]}
      ]
    },
    {
      id: 14, title: "Módulo 14 — Phrasal Verbs", subtitle: "Verbos Compostos", color: "bg-sky-600", icon: <Headphones />,
      content: [
        { topic: "Get...", items: [
          { en: "Get up", pt: "Levantar", phrase: "I get up at seven." },
          { en: "Get in", pt: "Entrar", phrase: "Get in the car." },
          { en: "Get out", pt: "Sair", phrase: "Get out of here!" },
          { en: "Get along", pt: "Se dar bem", phrase: "We get along well." },
          { en: "Get over", pt: "Superar", phrase: "Get over it." },
          { en: "Get away", pt: "Fugir/Escapar", phrase: "He got away." },
          { en: "Get back", pt: "Voltar", phrase: "When will you get back?" },
          { en: "Get by", pt: "Se virar", phrase: "I'm getting by." },
          { en: "Get through", pt: "Atravessar/Venc.", phrase: "I got through the day." },
          { en: "Get on", pt: "Subir (ônibus)", phrase: "Get on the bus." }
        ]},
        { topic: "Take...", items: [
          { en: "Take off", pt: "Decolar/Tirar", phrase: "Take off your hat." },
          { en: "Take out", pt: "Tirar/Levar", phrase: "Take out the trash." },
          { en: "Take over", pt: "Assumir contr.", phrase: "He took over the company." },
          { en: "Take up", pt: "Começar algo", phrase: "Take up a new hobby." },
          { en: "Take after", pt: "Puxar a alguém", phrase: "He takes after his father." },
          { en: "Take back", pt: "Retirar o dito", phrase: "Take it back!" },
          { en: "Take on", pt: "Aceitar desaf.", phrase: "Take on a new task." },
          { en: "Take in", pt: "Absorver/Engan.", phrase: "It was hard to take in." },
          { en: "Take down", pt: "Anotar/Derrub.", phrase: "Take down his number." },
          { en: "Take away", pt: "Levar embora", phrase: "Don't take it away." }
        ]},
        { topic: "Look...", items: [
          { en: "Look for", pt: "Procurar", phrase: "I'm looking for my keys." },
          { en: "Look forward to", pt: "Ansiar por", phrase: "I look forward to it." },
          { en: "Look after", pt: "Cuidar de", phrase: "Look after the baby." },
          { en: "Look up", pt: "Pesquisar (dic.)", phrase: "Look it up online." },
          { en: "Look out", pt: "Cuidado!", phrase: "Look out! A car!" },
          { en: "Look into", pt: "Investigar", phrase: "I'll look into it." },
          { en: "Look away", pt: "Desviar o olhar", phrase: "Don't look away." },
          { en: "Look back", pt: "Olhar pra trás", phrase: "Don't look back." },
          { en: "Look around", pt: "Olhar em volta", phrase: "Let's look around." },
          { en: "Look down", pt: "Olhar p/ baixo", phrase: "Look down at your feet." }
        ]},
        { topic: "Put...", items: [
          { en: "Put on", pt: "Vestir", phrase: "Put on your coat." },
          { en: "Put off", pt: "Adiar", phrase: "Don't put it off." },
          { en: "Put away", pt: "Guardar", phrase: "Put away your toys." },
          { en: "Put up with", pt: "Tolerar", phrase: "I can't put up with it." },
          { en: "Put down", pt: "Colocar no chão", phrase: "Put down the bag." },
          { en: "Put out", pt: "Apagar (fogo)", phrase: "Put out the fire." },
          { en: "Put back", pt: "Colocar de volta", phrase: "Put it back there." },
          { en: "Put together", pt: "Montar", phrase: "Put it all together." },
          { en: "Put through", pt: "Completar lig.", phrase: "Put me through to him." },
          { en: "Put in", pt: "Inserir/Colocar", phrase: "Put in the code." }
        ]}
      ]
    },
    {
      id: 15, title: "Módulo 15 — Idioms & Slang", subtitle: "Domínio Avançado", color: "bg-rose-600", icon: <Star />,
      content: [
        { topic: "Expressões", items: [
          { en: "Piece of cake", pt: "Mamão c/ açúcar", phrase: "That test was a piece of cake." },
          { en: "Break a leg", pt: "Boa sorte", phrase: "Go on stage and break a leg!" },
          { en: "Under the weather", pt: "Indisposto", phrase: "I'm feeling under the weather." },
          { en: "Spill the beans", pt: "Contar segredo", phrase: "Come on, spill the beans!" },
          { en: "Bite the bullet", pt: "Encarar o probl.", phrase: "I'll just bite the bullet." },
          { en: "Cost an arm/leg", pt: "Custar um rim", phrase: "It cost an arm and a leg." },
          { en: "Hit the sack", pt: "Ir dormir", phrase: "I'm tired, time to hit the sack." },
          { en: "Let the cat out", pt: "Revelar segredo", phrase: "She let the cat out of the bag." },
          { en: "Cold feet", pt: "Amarelar", phrase: "He got cold feet before the wedding." },
          { en: "Blue moon", pt: "Raramente", phrase: "It happens once in a blue moon." }
        ]},
        { topic: "Gírias", items: [
          { en: "Cool", pt: "Legal/Bacana", phrase: "That's a cool shirt." },
          { en: "Awesome", pt: "Incrível", phrase: "The party was awesome." },
          { en: "Lit", pt: "Mto animado", phrase: "The concert was lit!" },
          { en: "Sick", pt: "Irado/Nojento", phrase: "Those shoes are sick!" },
          { en: "Cap / No cap", pt: "Mentira/Vdd", phrase: "I'm not lying, no cap." },
          { en: "Bet", pt: "Pode crer/Ok", phrase: "Want to go? Bet." },
          { en: "Lowkey", pt: "Discretamente", phrase: "I lowkey like her." },
          { en: "Highkey", pt: "Mto/Obviam.", phrase: "I highkey want pizza." },
          { en: "Sus", pt: "Suspeito", phrase: "That guy is acting sus." },
          { en: "Extra", pt: "Exagerado", phrase: "Stop being so extra." }
        ]},
        { topic: "Abreviações", items: [
          { en: "ASAP", pt: "O mais rápido poss.", phrase: "I need this ASAP." },
          { en: "FYI", pt: "Para sua info.", phrase: "FYI, the meeting is cancelled." },
          { en: "BTW", pt: "A propósito", phrase: "BTW, I saw your mom today." },
          { en: "IDK", pt: "Não sei", phrase: "IDK what to do." },
          { en: "LOL", pt: "Rindo alto", phrase: "That was so funny, LOL." },
          { en: "BRB", pt: "Já volto", phrase: "I have to go, BRB." },
          { en: "OMG", pt: "Meu Deus", phrase: "OMG, look at that!" },
          { en: "LMK", pt: "Me avise", phrase: "LMK if you are coming." },
          { en: "TTYL", pt: "Falo c/ vc dep.", phrase: "I'm busy, TTYL." },
          { en: "DIY", pt: "Faça vc mesmo", phrase: "I love DIY projects." }
        ]},
        { topic: "Nativo", items: [
          { en: "What's up?", pt: "E aí?", phrase: "What's up, everyone?" },
          { en: "How's it going?", pt: "Como vai?", phrase: "How's it going today?" },
          { en: "You know", pt: "Sabe", phrase: "It's hard, you know?" },
          { en: "Like", pt: "Tipo", phrase: "It was, like, really big." },
          { en: "Kind of", pt: "Meio que", phrase: "I'm kind of tired." },
          { en: "Sort of", pt: "Meio que (Sort)", phrase: "I sort of like it." },
          { en: "I mean", pt: "Quero dizer", phrase: "I mean, it's not bad." },
          { en: "Actually", pt: "Na verdade", phrase: "Actually, I'm late." },
          { en: "Basically", pt: "Basicamente", phrase: "Basically, he won." },
          { en: "Honestly", pt: "Honestamente", phrase: "Honestly, I don't care." }
        ]}
      ]
    },
  ], []);

  const currentModule = modules[activeModule];

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8 font-sans pb-40 md:pb-64">
      {/* Header Interativo */}
      <header className="max-w-7xl mx-auto mb-10 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-sm mb-4">
          <Languages className="text-blue-600 mr-2" size={32} />
          <h1 className="text-3xl md:text-5xl font-black text-slate-800">English Mind Maps <span className="text-blue-600">600+</span></h1>
        </div>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto">Navegue pelos 15 módulos para dominar 600 situações essenciais do inglês cotidiano.</p>
      </header>

      {/* Grid de Navegação de Módulos (Scroll Lateral no Mobile) */}
      <nav className="max-w-7xl mx-auto flex overflow-x-auto gap-3 pb-6 mb-8 no-scrollbar scroll-smooth">
        {modules.map((mod, idx) => (
          <button
            key={mod.id}
            onClick={() => handlePageChange(idx)}
            className={`flex-shrink-0 px-6 py-4 rounded-3xl font-bold transition-all flex flex-col items-center gap-2 border-2 ${
              activeModule === idx 
              ? `${mod.color} text-white border-white shadow-xl scale-105` 
              : "bg-white text-slate-400 border-slate-100 hover:border-blue-200"
            }`}
          >
            <div className={activeModule === idx ? "text-white" : "text-slate-300"}>{mod.icon}</div>
            <span className="text-sm whitespace-nowrap">Módulo {mod.id}</span>
          </button>
        ))}
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto relative">
        {/* Module Banner */}
        <div className={`${currentModule.color} text-white p-8 md:p-12 rounded-[3rem] shadow-2xl mb-12 transform -rotate-1 relative overflow-hidden`}>
           <div className="relative z-10">
              <span className="text-xs font-black uppercase tracking-[0.3em] opacity-70">Guia de Estudo</span>
              <h2 className="text-4xl md:text-6xl font-black uppercase mt-2">{currentModule.title}</h2>
              <p className="text-xl md:text-2xl mt-4 opacity-90 font-medium italic">"{currentModule.subtitle}"</p>
           </div>
           {/* Abstract Decoration */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-20 -mt-20"></div>
           <div className="absolute bottom-0 right-20 w-32 h-32 bg-white opacity-5 rounded-full mb-10"></div>
        </div>

        {/* Content Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {currentModule.content.map((section, sIdx) => (
            <div key={sIdx} className="flex flex-col group">
              <div className="h-full bg-white p-8 rounded-[2.5rem] shadow-lg border-b-8 border-slate-200 relative transition-all hover:shadow-2xl hover:-translate-y-2">
                {/* Decorative Pin */}
                <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-4 border-white shadow-md z-20 ${currentModule.color}`}></div>
                
                <h3 className="font-black text-slate-800 uppercase text-xs mb-8 pb-4 border-b-2 border-slate-50 flex items-center justify-center gap-2 tracking-widest">
                   {section.topic}
                </h3>

                <div className="space-y-8">
                  {section.items.map((item, iIdx) => (
                    <div key={iIdx} className="relative pl-4 border-l-2 border-slate-100 hover:border-blue-400 transition-colors">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900 text-lg leading-tight">{item.en}</span>
                        <span className="text-blue-500 text-[10px] font-black uppercase tracking-tighter mt-1">{item.pt}</span>
                      </div>
                      <div className="mt-2 text-slate-500 text-xs italic bg-slate-50 p-2 rounded-xl group-hover:bg-blue-50 transition-colors">
                        "{item.phrase}"
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer Floating Navigation - Agora com visibilidade condicional baseada no scroll */}
      <footer className={`fixed bottom-0 left-0 right-0 md:bottom-6 md:left-1/2 md:-translate-x-1/2 w-full md:w-[90%] max-w-4xl bg-white/90 backdrop-blur-md p-4 md:rounded-full shadow-[0_-10px_20px_rgba(0,0,0,0.05)] md:shadow-2xl border-t md:border border-white/50 flex justify-between items-center px-8 z-50 transition-all duration-500 transform ${isFooterVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
        <button 
          disabled={activeModule === 0}
          onClick={() => handlePageChange(activeModule - 1)}
          className="p-3 rounded-full hover:bg-slate-100 text-slate-600 disabled:opacity-20 transition-all active:scale-95"
        >
          <ChevronLeft size={28} />
        </button>
        
        <div className="hidden md:flex flex-col items-center">
          <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Progresso</span>
          <div className="flex gap-1.5 mt-1">
            {modules.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all ${activeModule === i ? "bg-blue-600 w-8" : "bg-slate-200 w-2"}`}></div>
            ))}
          </div>
        </div>

        <div className="text-slate-800 font-black text-xl">
          {activeModule + 1} <span className="text-slate-300 text-sm">/ {modules.length}</span>
        </div>

        <button 
          disabled={activeModule === modules.length - 1}
          onClick={() => handlePageChange(activeModule + 1)}
          className="p-3 rounded-full hover:bg-slate-100 text-slate-600 disabled:opacity-20 transition-all active:scale-95"
        >
          <ChevronRight size={28} />
        </button>
      </footer>

      {/* Global Learning Tips */}
      <div className="max-w-7xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-80">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 flex items-start gap-4">
          <div className="p-3 bg-blue-100 rounded-2xl text-blue-600"><Star size={24} /></div>
          <div>
            <h4 className="font-bold text-slate-800">Técnica Shadowing</h4>
            <p className="text-xs text-slate-500 mt-1">Repita as frases em voz alta logo após ler para melhorar sua cadência e pronúncia.</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 flex items-start gap-4">
          <div className="p-3 bg-amber-100 rounded-2xl text-amber-600"><Lightbulb size={24} /></div>
          <div>
            <h4 className="font-bold text-slate-800">Chunking Method</h4>
            <p className="text-xs text-slate-500 mt-1">Não decore palavras soltas. Decore blocos de frases prontas como as deste guia.</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 flex items-start gap-4">
          <div className="p-3 bg-rose-100 rounded-2xl text-rose-600"><Zap size={24} /></div>
          <div>
            <h4 className="font-bold text-slate-800">Imersão Digital</h4>
            <p className="text-xs text-slate-500 mt-1">Configure seus aparelhos para inglês e use essas frases em conversas reais.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;