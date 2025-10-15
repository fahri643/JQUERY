let data = []
let myTodo = $("#myTodo")
let validasiInput = $("#validasi_input")
let checkbox = $("#flexCheckDefault")
let todo = $("#to_do")
let done = $("#done")

$("#submit").on("click", function () {

    if (myTodo.val() === "") {
        validasiInput.text("Input tidak boleh kosong")
        return
    }

    data.push({
        task_list: myTodo.val(),
        status: checkbox.is(":checked")
    })

    let dataTodo = data.filter(d=> d?.status === false) ?? []
    let dataDone = data.filter(d=> d?.status === true) ?? []

    if (data.length > 0) {
        todo.html(`${$.map(dataTodo, (d, i) => `<li>${d.task_list} <a class="text-danger" href="#" onclick="deletelist(${i})">Hapus</a></li>`).join('')}`)
        done.html(`${$.map(dataDone, (d, i) => `<li>${d.task_list} <a class="text-danger" href="#" onclick="deletelist(${i})">Hapus</a></li>`).join('')}`)
    }

    
    myTodo.val("")
    checkbox.prop('checked', false)
    validasiInput.text("")
    $('#exampleModal').modal('hide')
})

function deletelist(i) {
    data.splice(i, 1)   

    let dataTodo = data.filter(d=> d?.status === false) ?? []
    let dataDone = data.filter(d=> d?.status === true) ?? []

    if (data.length > 0) {
        todo.html(`${$.map(dataTodo, (d, i) => `<li>${d.task_list} <a class="text-danger" href="#" onclick="deletelist(${i})">Hapus</a></li>`).join('')}`)
        done.html(`${$.map(dataDone, (d, i) => `<li>${d.task_list} <a class="text-danger" href="#" onclick="deletelist(${i})">Hapus</a></li>`).join('')}`)
    } else {
        todo.html("")
        done.html("")
    }
}