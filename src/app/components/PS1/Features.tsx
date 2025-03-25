const Features = () => {
    return(
        <section className="px-72 text-center flex flex-col items-center">
            <div className="flex w-[80%] items-left gap-16 mb-12">
                <span className="cursor-pointer hover:text-primary">Billing</span>
                <span className="cursor-pointer hover:text-primary">Authentication</span>
                <span className="cursor-pointer hover:text-primary">Emailing</span>
            </div>
            <div className="flex h-[60vh] w-full bg-primary rounded-lg" />
        </section>
    )
}

export default Features;