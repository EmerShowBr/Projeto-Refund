// Sleeciona os elementos do formulario
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const expense = document.getElementById("expense")
const category = document.getElementById("category")

//seleciona os elmetnos da lista
const expenseList = document.querySelector("ul")
const expensesQuantity = document.querySelector("aside header p span")
const expensesTotal = document.querySelector("aside header h2")
//Captura o evento de imput para formatar o valor
amount.oninput = () => {
  //obem o valor atual do imput e romove os caracteres nao numericos
  let value = amount.value.replace(/\D/g, "")

  //tranforma em centavos
  value = Number(value) / 100

  //atualiza o valor do imput
  amount.value = formatCurrencyBRL(value)
}

function formatCurrencyBRL(value){
  //formata o valor no padrao BRL (real)
  value = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })

  return value
}


//Captura o eventeo de submit do formulario apra obter os valores
form.onsubmit = (event) => {
  // Previne o comportamento padrao de recarregar a pagina
  event.preventDefault()
//cria um novo objeto com os detalhes da nova despesa
  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),  
  }

  // Chama função que irá adicionar o item na lista
  expenseAdd(newExpense)
}


// Adiciona uma novo item na lista 
function expenseAdd(newExpense) {
  try{
    //cria o elemento para dicionar o item (li) na lista (ul)
    const expenseItem = document.createElement("li")
    expenseItem.classList.add("expense")

    //cria o icone da categoria
    const expenseIcon = document.createElement("img")
    expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`)
    expenseIcon.setAttribute("alt", newExpense.category_name)

    //cria a info da despesa
    const expenseInfo = document.createElement("div")
    expenseInfo.classList.add("expense-info")

    //cria o nome da despesa.
    const expenseName = document.createElement("strong")
    expenseName.textContent = newExpense.expense

    //cria a categoria da despesa
    const expenseCategory = document.createElement("span")
    expenseCategory.textContent = newExpense.category_name

    // adiciona name e category em expenseInfo (div das infromacoes da despesa)
    expenseInfo.append(expenseName, expenseCategory)

    // cria o valor da despesa
    const expenseAmount = document.createElement("span")
    expenseAmount.classList.add("expense-amount")
    expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount
      .toUpperCase()
      .replace("R$", "")}`

      // cria o icone remover
      const removeICon = document.createElement("img")
      removeICon.classList.add("remove-icon")
      removeICon.setAttribute("src", "img/remove.svg")
      removeICon.setAttribute("alt", "remover")

    //adiciona as informaçoes no item.
    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeICon)

    //adicona o itme na lista
    expenseList.append(expenseItem)

    //limpa o formulário para adicionar um novo item
    formClear()

    // atualiza os totais
    updateTotals()

  } catch (error) {
    alert("Não foi possivel atualizar a lista de despesas.")
    console.log(error)
  }
}

// Atualiza os totais (quantidae de itens + valores)
function updateTotals(){ 
  try {
    // recupera todos os itens que sao (li) da lista (ul)
    const items = expenseList.children
    

    // Atualiza a quantidade de itens da lista
    expensesQuantity.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa" } `

    // Veriável par incrementar o total
    let total = 0

    //percorre cada item que eh (Li) da lista (Ul) pegando o valor e acrescentando aqui a soma.
    // A segunda linha abaixo de FOR explicado: Quando ele percorrer item por item eu precios selecioanr o (valor)
    for(let item = 0; item < items.length; item++) {
      const itemAmount = items[item].querySelector(".expense-amount")

      //remover caracternes nao numericos e substitui a virgula pelo ponto
      let value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",",".") 
      
      //converte o vlaor para float
      value = parseFloat(value)

      //verificar se eh um numero válido
      if(isNaN(value)) {
        return alert("Não foi possivel calcular o total. O valor não parece ser um número.")
      }

      //incrementar valor total. Darai parafazer assim:     total = total+ value Escrevi com o number(vlaue) so para garantir que he mesmo um numero
      total += Number(value)
    }


    // cria a span para adiocionar o R$ formatado.
    const symbolBRL = document.createElement("small")
    symbolBRL.textContent = "R$"

    //formata o valort e remove o R$ que será exibido pela small com o estilo cusmomizado do css
    total = formatCurrencyBRL(total).toUpperCase().replace("R$", "")

    // limpa o conatudo do elmento 
    expensesTotal.innerHTML = ""
  // adiociona o simbolo da moeda e o valor tootal fomartado
    expensesTotal.append(symbolBRL, total)


  } catch (error) {
    console.log(error)
    alert("Não foi possivel atualizar os totais.")
  }
}

// evento que captura clique nos itens da lista 
expenseList.addEventListener("click", function (event) {
  //verificar se o elemento clicado eh o icone de rmeover 
  if(event.target.classList.contains("remove-icon")){
    // obtem a li (pai) do elemento clicado
    const item = event.target.closest(".expense")

    //rtemove o item da lsita 
    item.remove()
  }

  //atualiza os tootais 
  updateTotals()
})

function formClear () {
  // limpa os inputs
  expense.value = ""
  category.value = ""
  amount.value = ""

  // coloca o foco no imput de amount
  expense.focus()
}
