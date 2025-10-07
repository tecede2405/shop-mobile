//Change Status
const buttonChangeStatus = document.querySelectorAll("[button-change-status]");


if(buttonChangeStatus.length > 0) {

    //Lấy ra from định nghĩa ở file pug
    const formChangeStatus = document.querySelector("#form-change-status");
    //lấy thuộc tính path tự định nghĩa
    const path = formChangeStatus.getAttribute("data-path");
    

    buttonChangeStatus.forEach(button => {
        // Dán event click để thay đổi status
        button.addEventListener("click", () => {
            //lấy thuộc tính status đã định nghĩa
            const statusCurrent = button.getAttribute("data-status");
            //lấy thuộc tính id đã định nghĩa
            const id = button.getAttribute("data-id");

            //khi click vào sẽ set lại status
            let statusChange = statusCurrent == "active" ? "inactive" : "active";

            //thêm ?method=PATCH để sử dụng phương thức PATCH cảu method-override
            const action = path + `/${statusChange}/${id}?_method=PATCH`;

            formChangeStatus.action = action;

            formChangeStatus.submit();

        })
    })
}

//End change Status

// Delete Product
const buttonDelete = document.querySelectorAll("[button-delete]");
if(buttonDelete.length > 0) {
    //gọi form từ file pug
    const formDeleteItem = document.querySelector("#form-delete-item");
    //lấy path để truyền id item
    const path = formDeleteItem.getAttribute("data-path");
    
    buttonDelete.forEach(button => {
        button.addEventListener("click", () => {
            const isConfirm = confirm("Bạn có chắc xóa sản phẩm này không ?");

            if(isConfirm){
                const id = button.getAttribute("data-id");

                //nối id item vào path
                const action = `${path}/${id}?_method=DELETE`;

                //gán action bằng action mới đã nối id vào form
                formDeleteItem.action = action;

                formDeleteItem.submit();
            }
        })
    })
}