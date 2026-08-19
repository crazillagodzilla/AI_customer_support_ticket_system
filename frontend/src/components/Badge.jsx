import "../styles/badge.css";
function Badge({ type, value }) {

    const className = `${type.toLowerCase()}-badge ${value.toLowerCase().replaceAll("_", "-")}`;

    return (
        <span className={className}>
            {value.replaceAll("_", " ")}
        </span>
    );
}

export default Badge;