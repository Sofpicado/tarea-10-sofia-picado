const userGrid = document.getElementById("userGrid");

const getUsers = async () => {
  try {
    const response = await fetch("https://reqres.in/api/users", {
      headers: {
        "x-api-key": "reqres_a4922652a20f49ef9898e028b0f68055"
      }
    });

    const { data } = await response.json();
    renderUsers(data);
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
  }
};

const renderUsers = (users) => {
  users.forEach(user => {
    const card = document.createElement("div");
    card.className = "col-md-4 col-lg-3";

    card.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${user.avatar}" class="card-img-top" alt="${user.first_name}" />
        <div class="card-body">
          <h5 class="card-title">${user.first_name} ${user.last_name}</h5>
          <p class="card-text"><strong>Email:</strong> ${user.email}</p>
          <p class="card-text"><strong>ID:</strong> ${user.id}</p>
        </div>
      </div>
    `;

    userGrid.appendChild(card);
  });
};

getUsers();