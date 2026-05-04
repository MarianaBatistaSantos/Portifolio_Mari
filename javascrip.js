const textos = {
            pt: {
                about_text: [
                    "Sou desenvolvedora Full-Stack em formação, estudante de Análise e Desenvolvimento de Sistemas pela PUCPR. Construo aplicações do front-end ao back-end com foco em código limpo, experiência do usuário e soluções que resolvem problemas reais.",
                    "Tenho fluência em inglês (C1), conquistada durante minha experiência no Canadá — o que me dá facilidade tanto para trabalhar com documentação técnica internacional quanto para colaborar em ambientes multiculturais.",
                    "Aprender rápido, iterar e transformar ideias em código fazem parte do meu processo. Estou construindo minha base técnica com consistência e buscando minha primeira oportunidade para gerar valor de verdade."
                ]
            },  
            en: {
                about_text: [
                    "I'm a Full-Stack Developer in training, studying Systems Analysis and Development at PUCPR (Brazil). I build applications from front-end to back-end with a focus on clean code, user experience, and solutions that solve real problems.",
                    "I'm fluent in English (C1), developed during my time living in Canada — which makes it natural for me to work with international technical documentation and collaborate in multicultural environments.",
                    "Learning fast, iterating, and turning ideas into working code are part of how I operate. I'm building my technical foundation consistently and looking for my first opportunity to make a real impact."
               ]
           }   
        }

        function changelanguage(lang) {
            document.getElementById("about_text").innerHTML = textos[lang].about_text.map(p => `<p>${p}</p>`).join("<br><br>");
       }