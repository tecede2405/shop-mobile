//button status
const buttonStatus = document.querySelectorAll("[button-status]");
if(buttonStatus.length > 0){

    //lấy ra url hiện tại
    let url = new URL(window.location.href);

    buttonStatus.forEach(button => {
        button.addEventListener("click", function(){

            //lấy giá trị của button-status đã gán trước đó 
            const status = button.getAttribute("button-status");

            //lấy giá trị status và gán cho window.location.href để thay đổi trạng thái của button
            if(status){
                url.searchParams.set("status", status);
            }
            //nếu không có giá trị status thì xóa nó đi
            else{
                url.searchParams.delete("status");
            }
            window.location.href = url.href;
        });
    });
}


//form search
const formSearch = document.querySelector("#form-search");
if(formSearch){
    let url = new URL(window.location.href);

    formSearch.addEventListener("submit", (e) => {
        e.preventDefault();//ngăn chặn hành vi mặc định của form
        const keyword = e.target.elements.keyword.value; //lấy giá trị của input có name là keyword

        if(keyword){
            url.searchParams.set("keyword", keyword);
        }
        //nếu không có giá trị status thì xóa nó đi
        else{
            url.searchParams.delete("keyword");
        }
        window.location.href = url.href;
    });
}

//Pagination

const buttonsPagination = document.querySelectorAll("[button-pagination]");
if(buttonsPagination){
    //định nghĩa params 
    let url = new URL(window.location.href);

    // dùng vòng lặp thêm events cho mỗi button để chuyển trang
    buttonsPagination.forEach(button => {
        button.addEventListener("click", () => {

            //lấy số trang dựa vào thuộc tính tự định nghĩa trước đó 
            const page = button.getAttribute("button-pagination");

            //set số trang lên params 
            url.searchParams.set("page", page);

            //chuyển hướng đến trang
            window.location.href = url.href;

        });
    });
}


//checkbox multi

const checkboxMulti = document.querySelector("[checkbox-multi]");


if(checkboxMulti){
    const inputCheckAll = checkboxMulti.querySelector("input[name='checkall']");

    const inputIds = checkboxMulti.querySelectorAll("input[name='id']")

    //Logic ô check box all
    inputCheckAll.addEventListener("click", () => {
        if(inputCheckAll.checked){
            inputIds.forEach(input => {
                input.checked = true;
            });
        }
        else {
             inputIds.forEach(input => {
                input.checked = false;
            });
        }
    });

    //logic ô checkbox các phần tử 
    inputIds.forEach(input => {
        input.addEventListener("click", () => {
            const countChecked = checkboxMulti.querySelectorAll("input[name='id']:checked").length;
            
            if(countChecked == inputIds.length ){
                inputCheckAll.checked= true;
            }
            else {
                inputCheckAll.checked = false;  
            }
        });
    });
}

//form change-multi 
const formChangeMulti = document.querySelector("[form-change-multi]");
if(formChangeMulti){
    formChangeMulti.addEventListener("submit", (e) => {
        // ngăn load lại trang
        e.preventDefault();
        const checkboxMulti = document.querySelector("[checkbox-multi]");
        const inputsChecked = checkboxMulti.querySelectorAll("input[name='id']:checked");


        const typeChange = e.target.elements.type.value; //lấy giá trị của input có name là type

        if(typeChange === "delete-all"){
            const isConfirm = confirm("Bạn có chắc muốn xóa tất cả sản phẩm này không ?");

            //nếu không đồng ý thì không làm gì cả
            if(!isConfirm){
                return;
            }
        }

        if(inputsChecked.length > 0 ){
            let ids = [];
            const inputIds = formChangeMulti.querySelector("input[name='ids']");

            inputsChecked.forEach(input => {
                const id = input.value;
                if(typeChange == "change-position"){
                    //Truy vấn ra phần tử cha để query đến phần tử con
                    const position = input.closest("tr").querySelector("input[name='position']").value;
                    ids.push(`${id}-${position}`);
                }
                else {
                    ids.push(id);
                }
                //nối chuỗi
                inputIds.value = ids.join(", ");
            });

            formChangeMulti.submit();
        }
        else {
            alert("Vui lòng chọn ít nhất 1 sản phẩm để áp dụng!");
        }
    });
}   

// show alert 

const showAlert = document.querySelector("[show-alert]");
if(showAlert){
    const time = parseInt(showAlert.getAttribute("data-time"));
    const closeAlert = showAlert.querySelector("[close-alert]");
    closeAlert.addEventListener("click", () => {
        showAlert.classList.add("alert-hidden");
    })

    //add class cho alert sau 5 giây
    setTimeout(()=>{
        showAlert.classList.add("alert-hidden");
    },3000);
}


// upload image preview

const uploadImage = document.querySelector("[upload-image]");
if(uploadImage){

    const uploadImageInput = uploadImage.querySelector("[upload-image-input]");
    const uploadImagePreview = uploadImage.querySelector("[upload-image-preview]");

    const deleteImageButton = uploadImage.querySelector("[upload-image-remove]");

    // hiển thị ảnh
    uploadImageInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if(file){
            uploadImagePreview.src = URL.createObjectURL(file);
            deleteImageButton.classList.remove("d-none");
        }
    });

    // xóa ảnh
    if(uploadImageInput.value === "" && uploadImagePreview.getAttribute("src") === ""){
        deleteImageButton.classList.add("d-none");
    }

    deleteImageButton.addEventListener("click", () => {
        uploadImageInput.value = "";
        uploadImagePreview.src = "";
        deleteImageButton.classList.add("d-none");
    });
}