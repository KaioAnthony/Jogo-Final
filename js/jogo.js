// alert("Bem Vindo");
var altura = 0;
var largura = 0;
var vidas = 1;
var tempo = 5;
var criaMosquitoTempo = 1500;
var pontos = 0;

//recupera o valor e salva em uma variavel
var nivel = localStorage.getItem("nivelJogo");



//tempo_mosquito
if(nivel === 'normal'){
    tempo = 15;
    criaMosquitoTempo = 1500;
} else if(nivel === 'dificil'){
    tempo = 20;
    criaMosquitoTempo = 1000;
}else if (nivel === 'chucknorris'){
    tempo = 25;
    criaMosquitoTempo = 750;
}
console.log(criaMosquitoTempo)

function ajustaTamanhoPalcoJogo(){

    altura = window.innerHeight;
    largura = window.innerWidth;
    console.log(altura, largura);

}

ajustaTamanhoPalcoJogo();

    function posicaoRandomica(){
    if(document.getElementById('mosquito')){
        document.getElementById('mosquito').remove();
        if(vidas > 3){
            // game over
            window.location.href='gameover.html'
        }else{
            document.getElementById('v'+vidas).src="img/coracao_vazio.png"
            vidas++;
        }
    }

    var posicaoX = Math.floor(Math.random() * largura) - 90;
    var posicaoY = Math.floor(Math.random() * altura) - 90;
    posicaoX = posicaoY < 0 ? 0 : posicaoX;
    posicaoY = posicaoY < 0 ? 0 : posicaoY;      
    
    console.log(posicaoX, posicaoY);

    // criar o elemento html

    var mosquito = document.createElement('img');
    mosquito.src = '/img/mosquito.png';
    mosquito.className = tamanhoAleatorio() +' '+    ladoAleatorio();
    mosquito.style.left = posicaoX + 'px';
    mosquito.style.top = posicaoY + 'px';
    mosquito.style.position = 'absolute';
    mosquito.id = 'mosquito';
    document.body.appendChild(mosquito);
    
    // matar o mosquito 
    mosquito.onclick = function(){
        this.remove(); 
        if (this.src.includes('mosquito.png')) {
            pontos += 1
          document.getElementById('pontos').innerHTML = pontos;
        };

    }


}

function tamanhoAleatorio(){
    var classe = Math.floor(Math.random() * 3);
    switch(classe){
        case 0: 
            return 'mosquito1'
        case 1:
            return 'mosquito2'
        case 2:
            return 'mosquito3'
    }
}

function ladoAleatorio(){
    var classe = Math.floor(Math.random()*2);
    switch(classe){
        case 0:
            return 'ladoA';
        case 1:
            return 'ladoB'; 
    }
}

var cronometro = setInterval(function(){
    tempo -= 1;
    if (tempo < 0){
        window.location.href = 'vitoria.html'
    }else{
        document.getElementById('cronometro').innerHTML = tempo;
    }

}, 1000)