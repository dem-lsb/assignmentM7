const $ = (id) => document.getElementById(id)
// GET ADD EMPLOYEE FORM AND EMPLOYEE TABLE FROM THE DOM
const form = $('addForm')
const table = $('employees')

// SET A COUNT VARIABLE TO DISPLAY NEXT TO EMPLOYEES HEADER
let employeesCount = 0

// ADD EMPLOYEE
form.addEventListener('submit', (e) => {
    // PREVENT FORM SUBMISSION
    e.preventDefault();  
    
    // GET THE VALUES FROM THE TEXT BOXES
    let id = $('id').value
    let name = $('name').value
    let ext = $('extension').value
    let email = $('email').value
    let dep = $('department').value

    // INSERT A NEW ROW AT THE END OF THE EMPLOYEES TABLE
    let row = table.insertRow()
  
    // INSERT A CELL FOR EACH ITEM WITHIN THE NEW ROW
    let cellID = row.insertCell()
    let cellName = row.insertCell()
    let cellExt = row.insertCell()
    let cellEmail = row.insertCell()
    let cellDep = row.insertCell()


    // APPEND THE TEXT VALUES AS TEXT NODES WITHIN THE CELLS
    let text = document.createTextNode(id)
    cellID.appendChild(text)
    text = document.createTextNode(name)
    cellName.appendChild(text)
    text = document.createTextNode(ext)
    cellExt.appendChild(text)
    text = document.createTextNode(email)
    cellEmail.appendChild(text)
    text = document.createTextNode(dep)
    cellDep.appendChild(text)


    // CREATE THE DELETE BUTTON
    let cellDelete = row.insertCell()
    let deleteBtn = document.createElement('button')
    deleteBtn.className = 'btn btn-danger btn-sm float-end'
    text = document.createTextNode('X')
    deleteBtn.appendChild(text)
    cellDelete.appendChild(deleteBtn)

    // RESET THE FORM
    form.reset()
    // SET FOCUS BACK TO THE ID TEXT BOX
    $('id').focus()
    // INCREMENENT THE NUMBER OF EMPLOYEES IN THE TABLE
    employeesCount ++
    $('empCount').innerText = '(' + employeesCount + ')'
})

// DELETE EMPLOYEE

table.addEventListener('click', (e) => {
    if (e.target.tagName == 'BUTTON') {
        if (confirm('Are you sure you want to delete this employee?')) {
            table.deleteRow(e.target.parentElement.parentElement.rowIndex)
            employeesCount --
            $('empCount').innerText = '(' + employeesCount + ')'
        }
    }
})