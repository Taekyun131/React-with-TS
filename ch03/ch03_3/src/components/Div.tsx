import type {
  FC,
  DetailedHTMLProps,
  HTMLAttributes,
  PropsWithChildren,
} from "react";
import type { WidthHeight } from "./WidthHeight";
// 위치 타입과 속성 추가하기
import type { LeftRightTopBottom } from "./LeftRightTopBottom";

export type ReactDivProps = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;

// export type DivProps = ReactDivProps & PropsWithChildren<WidthHeight>;
// export type DivProps = ReactDivProps &
//   PropsWithChildren<WidthHeight> & {
//     src?: string;
//   };
export type DivProps = ReactDivProps &
  PropsWithChildren<WidthHeight> &
  LeftRightTopBottom & {
    src?: string;
  };

// export const Div: FC<DivProps> = ({
//   width,
//   height,
//   style: _style,
//   ...props
// }) => {
//   const style = { ..._style, width, height };
//   return <div {...props} style={style} />;
// };
// export const Div: FC<DivProps> = ({
//   width,
//   height,
//   style: _style,
//   src,
//   ...props
// }) => {
//   const style = {
//     ..._style,
//     width,
//     height,
//     backgroundImage: src && `url(${src})`,
//   };
//   return <div {...props} style={style} />;
// };
export const Div: FC<DivProps> = ({
  width,
  height,
  style: _style,
  src,
  className: _className,
  left,
  right,
  top,
  bottom,
  ...props
}) => {
  const className = ["box-border", src && "bg-gray-300", _className].join(" ");
  const style = {
    ..._style,
    width,
    height,
    backgroundImage: src && `url(${src})`,
    left,
    right,
    top,
    bottom,
  };
  return <div {...props} className={className} style={style} />;
};
