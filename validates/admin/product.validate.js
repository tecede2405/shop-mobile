module.exports.createPost = (req,res, next) => {
    if(!req.body.name){
        req.flash('error', 'Tên sản phẩm không được để trống!');
        res.redirect(req.get('Referer') || '/');
        return;
    }
    next();
}