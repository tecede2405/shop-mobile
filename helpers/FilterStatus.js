module.exports = (query) => {
    let filterStatus = [ 
        {
            name: "Tất cả",
            status: "",
            class: ""
        },
        {
            name: "Còn hàng",
            status: "active",
            class: ""
        },
        {
            name: "Hết hàng",
            status: "inactive",
            class: ""
        },
    ]
    
    //kiểm tra trạng thái của button để thêm class active khi click vào để đổi background xanh
    if(query.status){
        const index = filterStatus.findIndex(item => item.status === query.status);
        filterStatus[index].class = "active";
    }
    else{
        const index = filterStatus.findIndex(item => item.status === "");
        filterStatus[index].class = "active";
    }
    return filterStatus;
}