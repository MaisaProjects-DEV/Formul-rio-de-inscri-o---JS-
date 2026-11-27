// 1º PASSO 

const formulario = document.getElementById("formulario")

// 2º PASSO - adiciona um evento ao formulario

formulario.addEventListener("submit", function(event){
    
    // impede a página seja recarregada automaticamente
    event.preventDefault()

    // 3ºPASSO - CAPTURA VALORES DIGITADOS PELO USUARIO

    // captura do nome
    let nome = document.getElementById("nome").value

    // captura do email
    let email = document.getElementById("email").value

    // captura do telefone
    let telefone = document.getElementById("telefone").value


    let festa = document.getElementById("festa").value

    let mensagem = document.getElementById("mensagem").value

    if(telefone.trim() === ""){
        alert("digite seu telefone")

        //interrompe a execução do código
        return
    }

    // 4º PASSO - MONTAR A MENSAGEM QUE SERÁ ENVIADA PARA O WHATSAPP

    const textoWhatsapp = `Olá! gostaria de agendar o salão de festa como os animatronic
    nome:${nome}
    E-mail:${email}
    telefone:${telefone}
    tipo de festa:${festa}
    mensagem:${mensagem}
    `
    let mensagemCodificada = encodeURIComponent(textoWhatsapp)

    let numeroWhasapp = "5511981063994"

    let link = "https://wa.me/" + numeroWhasapp +"?text=" + mensagemCodificada

    window.location.href