window.SP_ASSISTANT_ASK=async(q,l)=>{await new Promise(r=>setTimeout(r,1500));if(/err/.test(q))return{stop:"error"};if(/limit/.test(q))return{stop:"budget"};return{text:{
ru:"Точную цену считаем после осмотра объекта и присылаем с разбивкой, поэтому здесь назвать её не могу. Нажмите зелёную кнопку WhatsApp и напишите тип объекта, площадь и что нужно сделать.",
tg:"Нархи дақиқро баъд аз дидани объект ҳисоб мекунем ва бо тафсил мефиристем. Тугмаи сабзи WhatsApp-ро пахш кунед ва навъи объект, масоҳат ва кори лозимиро нависед.",
en:"We work out the exact price after a site visit and send you a breakdown, so I can't give a figure here. Tap the green WhatsApp button and tell us the type of site, its area and what you need done.",
uz:"Aniq narxni obyektni koʻrgandan keyin hisoblab, batafsil yuboramiz. Yashil WhatsApp tugmasini bosing va obyekt turi, maydoni hamda nima qilish kerakligini yozing."}[l]}};
