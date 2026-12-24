import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useContactClickTracking } from "@/lib/analytics";
import ProjectContactModal from "@/components/ProjectContactModal";

function Tracking() {
  useContactClickTracking();
  return null;
}

afterEach(() => {
  cleanup();
  delete window.gtag;
  vi.restoreAllMocks();
});

describe("delegated contact measurement", () => {
  it.each(["screenshot", "Visit live site"])(
    "reports showcase %s clicks once without query parameters",
    (text) => {
      window.gtag = vi.fn();
      const view = render(
        <>
          <Tracking />
          <a
            href="https://wirgan.lovable.app/?private=value#details"
            data-analytics-event="outbound_click"
            data-analytics-project="Wirgan Voyage"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <span>{text}</span>
          </a>
        </>,
      );
      fireEvent.click(view.getByText(text));
      expect(window.gtag).toHaveBeenCalledExactlyOnceWith(
        "event",
        "outbound_click",
        {
          page_path: window.location.pathname,
          link_url: "https://wirgan.lovable.app/",
          project_title: "Wirgan Voyage",
        },
      );
    },
  );

  it.each([
    "/projects/clinical-rag-adhd-study-companion",
    "mailto:example@example.com",
    "javascript:void(0)",
  ])("does not send an outbound event for %s", (href) => {
    window.gtag = vi.fn();
    const view = render(
      <>
        <Tracking />
        <a
          href={href}
          data-analytics-event="outbound_click"
          onClick={(e) => e.preventDefault()}
        >
          Project
        </a>
      </>,
    );
    fireEvent.click(view.getByText("Project"));
    expect(window.gtag).not.toHaveBeenCalledWith(
      "event",
      "outbound_click",
      expect.anything(),
    );
  });

  it("ignores showcase clicks when gtag is not loaded", () => {
    const view = render(
      <>
        <Tracking />
        <a
          href="https://wirgan.lovable.app"
          data-analytics-event="outbound_click"
          onClick={(e) => e.preventDefault()}
        >
          Project
        </a>
      </>,
    );
    expect(() => fireEvent.click(view.getByText("Project"))).not.toThrow();
    expect(window.dataLayer).toBeUndefined();
  });

  it.each([
    ["https://wa.me/201038290203", "whatsapp_click"],
    ["mailto:moh.ali@aisolutions-egypt.com", "email_click"],
    ["https://www.linkedin.com/in/moh-ali-ai-solutions/", "linkedin_click"],
    ["https://lnkd.in/p/e2RMGsQN", "linkedin_click"],
    ["/downloads/mohamed-ali-cv.pdf", "cv_download"],
  ])("reports %s once, even when propagation stops", (href, eventName) => {
    window.gtag = vi.fn();
    const view = render(<><Tracking /><a href={href} onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}><span>Contact</span></a></>);
    fireEvent.click(view.getByText("Contact"));
    expect(window.gtag).toHaveBeenCalledExactlyOnceWith("event", eventName, { page_path: window.location.pathname });
  });

  it("does nothing when gtag is not loaded", () => {
    const view = render(<><Tracking /><a href="https://wa.me/201038290203" onClick={(e) => e.preventDefault()}>Contact</a></>);
    expect(() => fireEvent.click(view.getByText("Contact"))).not.toThrow();
    expect(window.dataLayer).toBeUndefined();
  });

  it("ignores unrelated links and lookalike domains", () => {
    window.gtag = vi.fn();
    const view = render(<><Tracking /><a href="https://linkedin.com.example.org" onClick={(e) => e.preventDefault()}>Other</a></>);
    fireEvent.click(view.getByText("Other"));
    expect(window.gtag).not.toHaveBeenCalled();
  });

  it("reports the valid project modal click that opens WhatsApp, without contact data", () => {
    window.gtag = vi.fn();
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const view = render(<><Tracking /><ProjectContactModal type="demo" projectTitle="Example project" open onClose={() => {}} /></>);
    const send = view.getByRole("button", { name: "Send via WhatsApp" });
    fireEvent.click(send);
    expect(window.gtag).not.toHaveBeenCalled();
    fireEvent.change(view.getByLabelText(/Full Name/), { target: { value: "Test Person" } });
    fireEvent.change(view.getByLabelText(/Phone Number/), { target: { value: "+201000000000" } });
    fireEvent.click(send);
    expect(open).toHaveBeenCalledExactlyOnceWith(expect.stringContaining("https://wa.me/201038290203?text="), "_blank", "noopener,noreferrer");
    expect(window.gtag).toHaveBeenCalledExactlyOnceWith("event", "whatsapp_click", { page_path: window.location.pathname });
  });

  it("removes the listener when unmounted", () => {
    window.gtag = vi.fn();
    const view = render(<Tracking />);
    view.unmount();
    const link = document.createElement("a");
    link.href = "https://wa.me/201038290203";
    link.addEventListener("click", (event) => event.preventDefault());
    document.body.appendChild(link);
    link.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    link.remove();
    expect(window.gtag).not.toHaveBeenCalled();
  });
});