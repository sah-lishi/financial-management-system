const getMatchStage = (req) => {
    if(req.user.role === "analyst")
        return {owner: req.user._id}
    return {}
}

export default getMatchStage