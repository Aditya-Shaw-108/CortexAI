
const getmeController = async (req,res)=>{
    try{
        const user = req.user;

        return res.status(200).json({
            user
        })
    }catch(err){
        return res.status(500).json({
            message:`user not found getme: ${err}`
        })
    }
}

module.exports = getmeController