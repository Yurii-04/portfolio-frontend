import Link from "next/link";
import {FC} from "react";

interface LogoProps {
  href?: string;
}

const Logo: FC<LogoProps> = ({href = '/home'}) => {
  return (
    <Link href={href} className="text-xl lg:text-2xl font-bold text-foreground">
      {"<Developer />"}
    </Link>
  );
};

export default Logo;