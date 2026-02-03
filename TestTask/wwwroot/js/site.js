window.openAdd = function () {
    document.getElementById("contactForm").action = "/Home/Create";

    document.getElementById("Id").value = "";
    document.querySelector("[name='Name']").value = "";
    document.querySelector("[name='MobilePhone']").value = "";
    document.querySelector("[name='JobTitle']").value = "";
    document.querySelector("[name='BirthDate']").value = "";

    document.getElementById("popup").classList.add("active");
    document.getElementById("overlay").classList.add("active");
};

window.openEdit = function (btn) {
    document.getElementById("contactForm").action = "/Home/Edit";

    document.getElementById("Id").value = btn.dataset.id;
    document.querySelector("[name='Name']").value = btn.dataset.name;
    document.querySelector("[name='MobilePhone']").value = btn.dataset.phone;
    document.querySelector("[name='JobTitle']").value = btn.dataset.job;
    document.querySelector("[name='BirthDate']").value = btn.dataset.birth ?? "";

    document.getElementById("popup").classList.add("active");
    document.getElementById("overlay").classList.add("active");
};

window.closePopup = function () {
    document.getElementById("popup").classList.remove("active");
    document.getElementById("overlay").classList.remove("active");
};

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("contactForm").onsubmit = function () {
        let phone = document.querySelector("[name='MobilePhone']").value;
        if (!/^\+?\d{10,13}$/.test(phone)) {
            alert("Неверный формат телефона");
            return false;
        }
        return true;
    };
});
