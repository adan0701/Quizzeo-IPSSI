import {useRef} from "react";
import {Link, NavLink} from "react-router";
import logo from "../assets/logo.png";
import {ROUTES} from "../utils/constants.ts";
import Icon from "./Icon.tsx";
import PurpleButton from "./PurpleButton.tsx";
import RedButton from "./RedButton.tsx";
import TextButton from "./TextButton.tsx";

interface IProps {
    links: { name: string, to: string }[],
    userName?: string,
    onLogout?: () => void,
    onLogin?: () => void,
    onRegister?: () => void,
}

const Header: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const menu = useRef<HTMLDialogElement>(null);
    const closeMenu = () => menu.current?.close();

    const logoLink = (
        <Link to={ROUTES.HOME} onClick={closeMenu} className={"shrink-0"}>
            <img src={logo} alt="Quizzeo, accueil" width={163} height={30}/>
        </Link>
    );

    const user = props.userName && (
        <div className={"flex items-center gap-3 px-3"}>
            <span aria-hidden="true" className={"size-10 flex items-center justify-center rounded-full bg-[#DBD5E8] text-sm text-[#553F7B]"}>
                {props.userName.split(" ").map((word) => word[0]).slice(0, 2).join("").toUpperCase()}
            </span>
            <span className={"text-base text-[#231A35]"}>{props.userName}</span>
        </div>
    );

    return (
        <header className={"px-5 lg:px-20 py-3 lg:py-4 flex items-center justify-between gap-12 bg-white border-b border-[#E5E1ED]"}>
            {logoLink}

            <nav className={"hidden lg:flex items-center gap-2 whitespace-nowrap"}>
                {props.links.map((link) =>
                    <NavLink key={link.to} to={link.to} end
                             className={({isActive}) => `px-3 py-2 text-base border-b-3 transition-colors duration-150 ${isActive
                                 ? "text-[#6F559B] border-[#F05A5B]"
                                 : "font-normal text-[#231A35] border-transparent rounded-lg hover:bg-[#F5F3FA] hover:text-[#6F559B]"}`}>
                        {link.name}
                    </NavLink>)}
                {user}
                {props.onLogout && <TextButton name="Se déconnecter" onClick={props.onLogout}/>}
                {props.onLogin && <TextButton name="Se connecter" onClick={props.onLogin}/>}
                {props.onRegister && <PurpleButton name="Créer un compte" onClick={props.onRegister}/>}
            </nav>

            <button type="button" aria-label="Ouvrir le menu" onClick={() => menu.current?.showModal()}
                    className={"lg:hidden size-12 flex items-center justify-center text-[#231A35] cursor-pointer"}>
                <Icon name="menu"/>
            </button>

            <dialog ref={menu} aria-label="Menu" onClick={(e) => e.target === e.currentTarget && closeMenu()}
                    className={"w-full max-w-none bg-white backdrop:bg-[#2B1F42]/60 transition duration-200 starting:open:-translate-y-full"}>
                <div className={"px-5 py-3 flex items-center justify-between border-b border-[#E5E1ED]"}>
                    {logoLink}
                    <button type="button" aria-label="Fermer le menu" onClick={closeMenu}
                            className={"size-12 flex items-center justify-center text-[#231A35] cursor-pointer"}>
                        <Icon name="x"/>
                    </button>
                </div>
                <nav className={"px-5 py-4 flex flex-col gap-1"}>
                    {props.links.map((link) =>
                        <NavLink key={link.to} to={link.to} end onClick={closeMenu}
                                 className={({isActive}) => `px-4 py-3 text-base rounded-xl ${isActive
                                     ? "bg-[#F5F3FA] text-[#6F559B]"
                                     : "font-normal text-[#231A35]"}`}>
                            {link.name}
                        </NavLink>)}
                </nav>
                {(user || props.onLogout || props.onLogin || props.onRegister) &&
                    <div className={"px-5 py-4 flex flex-col gap-3"}>
                        {user}
                        {props.onLogout && <PurpleButton name="Se déconnecter" onClick={() => {
                            closeMenu();
                            props.onLogout?.();
                        }}/>}
                        {props.onLogin && <PurpleButton name="Se connecter" onClick={() => {
                            closeMenu();
                            props.onLogin?.();
                        }}/>}
                        {props.onRegister && <RedButton name="Créer un compte" onClick={() => {
                            closeMenu();
                            props.onRegister?.();
                        }}/>}
                    </div>}
            </dialog>
        </header>
    )
}

export default Header
