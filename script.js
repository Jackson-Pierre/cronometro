
    let number = 0
    let cron
    let numberv2 = 0
    let minute = 0
    let minute2 = 0
    let hora = 0
    let horaFinal = 0
    let number1 = document.querySelector('#number1')
    let number2 = document.querySelector('#number2')
    let numberMinute = document.querySelector('#numberMinute')
    let preHora = document.querySelector('#preHora')
    let horatela = document.querySelector('#hora')
    let horafinal = document.querySelector('#horaFinal')

    function start(){
        if (number < 10)
        cron = setInterval(function() {
            if ( number >= 9 ){
                numberv2++
                number2.innerHTML = numberv2
                number = -1
                number1.innerHTML = number
            }
            if (numberv2 >= 6){
                numberv2 = 0
                number2.innerHTML = numberv2
                minute++
                numberMinute.innerHTML = minute
            }
            if (minute > 9){
                minute = 0
                numberMinute.innerHTML = minute
                minute2++
                preHora.innerHTML = minute2
            }
            if( minute2 > 5){
                minute2 = 0
                preHora.innerHTML = minute2
                hora++
                horatela.innerHTML = hora
            }
            if (hora > 9){
                hora = 0
                horatela.innerHTML = hora
                horaFinal++
                horafinal.innerHTML = horaFinal
            }
            number++
            number1.innerHTML = number
        }, 1000);
    }

    function stop(){
        clearInterval(cron)
    }

    function reset(){
        number = 0
        minute = 0
        numberv2 = 0
        minute2 = 0
        hora = 0
        horaFinal = 0
        number1.innerHTML = number
        number2.innerHTML = numberv2
        numberMinute.innerHTML = minute
        preHora.innerHTML = minute2
        horatela.innerHTML = hora
        horafinal.innerHTML = horaFinal
    }