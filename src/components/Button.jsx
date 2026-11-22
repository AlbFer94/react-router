function Button(props) {

    const variant = props.variant;
    const label = props.label;
    const classi = variant ? "btn btn-primary" : "btn btn-secondary";
    const onClick = props.onClick;

    return (
        < button className={classi} onClick={onClick} >
            {label}
        </button >
    );
}

export default Button;