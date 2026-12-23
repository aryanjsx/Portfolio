import IconifyIcon from "../IconifyIcon";

function SoftwareSkill(props) {
  return (
    <ul className="dev-icons">
      {props.logos.map((logo) => (
        <li
          key={logo.skillName}
          className="software-skill-inline"
          name={logo.skillName}
        >
          <span className="software-skill-icon">
            <IconifyIcon
              icon={logo.fontAwesomeClassname}
              style={logo.style}
            />
          </span>
          <span className="software-skill-name">{logo.skillName}</span>
        </li>
      ))}
    </ul>
  );
}

export default SoftwareSkill;
