import { ImageResponse } from "next/og";
import { Icon } from "../components/Icons";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function HelpdeskIcon() {
  return new ImageResponse(
    <div style={{
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#2a4636",
      color: "#eff3e9",
      borderRadius: 16,
    }}>
      <Icon name="headset" size={41} />
    </div>,
    size,
  );
}
