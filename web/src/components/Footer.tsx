const Footer: () => React.JSX.Element = () => {

    return (
        <footer className={"px-5 lg:px-20 py-8 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8 bg-[#2B1F42] text-[#DBD5E8] font-normal"}>
            <p className={"font-outfit text-xl font-semibold text-white"}>Quizzeo</p>
            <p className={"text-base grow"}>Créez un quiz, partagez son lien, découvrez les scores.</p>
            <p className={"text-sm"}>Projet Web UE1</p>
        </footer>
    )
}

export default Footer
