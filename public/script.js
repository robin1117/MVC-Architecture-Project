console.log('object');
let buttonsDel = document.querySelectorAll('#del')
let buttonsDon = document.querySelectorAll('#dn')

buttonsDel.forEach((button) => {
    button.addEventListener('click', async () => {
        let id = button.dataset.id
        let response = await fetch(`http://localhost:4000/todos/${id}`, { method: 'DELETE' })
        // await response.json()
        console.log(response);
        window.location.reload()
    })
})

buttonsDon.forEach((button) => {
    button.addEventListener('click', async () => {
        let id = button.dataset.id
        let response = await fetch(`http://localhost:4000/todos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ completed: true })
        })
        // await response.json()
        console.log(response);
        window.location.reload()
    })
})

