const FeedbackText = ({ name, text }) => {
    return (
        <div className="w-48 h-40 bg-primary rounded-lg p-4 flex flex-col gap-4">
            <div className="flex flex-row items-center justify-left gap-2" >
                <div className="w-8 h-8 bg-default rounded-full" />
                <p>{name}</p>
            </div>
            <hr className="w-[60%] ml-2"/>
            <p className="text-xs opacity-60">{text}</p>
        </div>
    )
}

export default FeedbackText