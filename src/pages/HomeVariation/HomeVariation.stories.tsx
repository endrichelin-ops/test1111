import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { MemoryRouter } from "react-router-dom";
import { HomeVariation } from "./HomeVariation";

const FIGMA_URL =
  "https://www.figma.com/design/LM7Ja5JXZd5iCQB50SQagC/%F0%9F%86%91--KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=1-808";

const meta = {
  title: "Pages/HomeVariation",
  component: HomeVariation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "KT 홈 화면 변형(`/home_variation`). Home 페이지와 동일한 콘텐츠지만 고정 높이 대신 스크롤 가능한 레이아웃. TopArea(fixed 상단) → 스크롤 섹션(Subtitle · 인터넷 계정 · 통신요금 · 프로모션 배너 · KT 안심 정보 · 인기 메뉴 · 도와드릴까요 · KT의 이런 상품 어떠세요?) → BottomCombi(fixed 하단).",
      },
    },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof HomeVariation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // 1. Subtitle
    await expect(canvas.getByText("케이티님")).toBeInTheDocument();
    // 3. 통신요금
    await expect(canvas.getByText("나의 통신요금")).toBeInTheDocument();
    await expect(canvas.getByText("108,170")).toBeInTheDocument();
    await expect(canvas.getByText("즉시납부")).toBeInTheDocument();
    // 5. KT 안심
    await expect(
      canvas.getByText("큐싱 사기, 안심QR로 예방하세요")
    ).toBeInTheDocument();
    // 6. 인기 메뉴
    await expect(canvas.getByText("#휴대폰결제")).toBeInTheDocument();
    // 7. 도와드릴까요 (CardBanner/sm ×3)
    await expect(canvas.getAllByText("고장진단케어")).toHaveLength(3);
  },
};

export const MobileViewport: Story = {
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};
