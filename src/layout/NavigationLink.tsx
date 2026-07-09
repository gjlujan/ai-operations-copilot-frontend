import { navigateTo } from "../app/router";

type NavigationLinkProps = {
  href: string;
  label: string;
  active: boolean;
};

export function NavigationLink({
  href,
  label,
  active,
}: NavigationLinkProps) {
  return (
    <a
      className={`nav-link${active ? " active" : ""}`}
      href={href}
      onClick={(event) => {
        event.preventDefault();
        navigateTo(href);
      }}
    >
      {label}
    </a>
  );
}
