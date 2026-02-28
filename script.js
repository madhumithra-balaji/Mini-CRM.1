function addLead() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let status = document.getElementById("status").value;

    if (name === "" || email === "") {
        alert("Please fill all fields");
        return;
    }

    let tableBody = document.getElementById("leadsBody");
  

tableBody.innerHTML += `
<tr>
  <td>${name}</td>
  <td>${email}</td>
  <td>
    <select onchange="updateStatus(this)">
      <option ${status === 'New' ? 'selected' : ''}>New</option>
      <option ${status === 'Contacted' ? 'selected' : ''}>Contacted</option>
      <option ${status === 'Converted' ? 'selected' : ''}>Converted</option>
    </select>
  </td>
  <td><button onclick="deleteLead(this)">Delete</button></td>
</tr>
`;

    // Clear input fields
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
}
     function deleteLead(button) {
  let row = button.parentElement.parentElement;
  row.remove();
}
function updateStatus(select) {
    let value = select.value.toLowerCase();

    // remove old classes
    select.classList.remove("new", "contacted", "converted");

    // add new class
    select.classList.add(value);
}