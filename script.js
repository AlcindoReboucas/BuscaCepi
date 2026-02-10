async function pesquisaraaa(){
    var cepInput = document.getElementById ("cepi")

  //  console.log(cepInput)
//    alert(cepInput.value)
    if(cepInput.value.length <=7){
        alert("CEP TEM NO MINIMO 8 DIGITOS. DIGITE O CEP CORRETAMENTE")
    }
    if(cepInput.value.length >= 9){
        alert("CEP INVALIDO! TENTE NOVAMENTE")
    }
    if(cepInput.value == ""){
        alert("CEP INVALIDO!")
    }else{
        var infoCep = await fetch(`https://viacep.com.br/ws/${cepInput.value}/json/`)
        var dados = await infoCep.json()
        console.log(infoCep)
        console.log(dados.localidade)
         console.log(dados.estado)
         console.log(dados.rua)
         console.log(dados.bairro)
         console.log(dados.ddd)
    
         document.getElementById("Cidade:").innerHTML = dados.localidade
         document.getElementById("Estado:").innerHTML = dados.estado
         document.getElementById("Cep:").innerHTML = dados.cep

         if(dados.rua == ""|dados.rua == null){
            document.getElementById("Rua:").innerHTML ="Sem Rua"
         }else{
         document.getElementById("Rua:").innerHTML = dados.rua
         }

         if(dados.bairro == ""|dados.bairro == null){
           document.getElementById("Bairro:").innerHTML ="Sem Bairro"
         }else{
            document.getElementById("Bairro:").innerHTML = dados.bairro
         }
         
         
         document.getElementById("DDD:").innerHTML = dados.ddd
    }
}

function deletar(){
document.getElementById ("cepi").value =""
}