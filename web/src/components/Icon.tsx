const PATHS = {
    plus: "M5 12H19M12 5V19",
    check: "M20 6L9 17L4 12",
    x: "M18 6L6 18M6 6L18 18",
    minus: "M5 12H19",
    menu: "M4 6H20M4 12H20M4 18H20",
    chevronDown: "M6 9L12 15L18 9",
    arrowLeft: "M19 12H5M12 19L5 12L12 5",
    copy: "M9 9H20V20H9V9ZM5 15H4V4H15V5",
    edit: "M12 20H21M16.5 3.5C17.3 2.7 18.7 2.7 19.5 3.5C20.3 4.3 20.3 5.7 19.5 6.5L7 19L3 20L4 16L16.5 3.5Z",
    alert: "M12 8V12M12 16H12.01M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2Z",
    help: "M9.09 9A3 3 0 0 1 14.92 10C14.92 12 11.92 13 11.92 13M12 17H12.01M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2Z",
    user: "M19 21V19A4 4 0 0 0 15 15H9A4 4 0 0 0 5 19V21M12 3A4 4 0 1 0 12 11A4 4 0 1 0 12 3Z",
    school: "M22 16V10L12 5L2 10L6 12M22 10L18 12M6 12L12 15L18 12M6 12V17C9 20 15 20 18 17V12",
    building: "M10 6H14M10 10H14M10 14H14M10 18H14M6 22V4A2 2 0 0 1 8 2H16A2 2 0 0 1 18 4V22H6Z",
} as const;

export type IconName = keyof typeof PATHS;

interface IProps {
    name: IconName,
    size?: number,
}

const Icon: (props: IProps) => React.JSX.Element = (props: IProps) => {
    const size = props.size || 24;

    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth={2 * 24 / size} strokeLinecap="round" strokeLinejoin="round"
             aria-hidden="true" className={"shrink-0"}>
            <path d={PATHS[props.name]}/>
        </svg>
    )
}

export default Icon
