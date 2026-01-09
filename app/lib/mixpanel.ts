/* eslint-disable @typescript-eslint/no-explicit-any */
import mixpanel from "mixpanel-browser";

const MIXPANEL_TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN as string;

let initialized = false;

export const initMixpanel = () => {
  if (!MIXPANEL_TOKEN) return;

  if (!initialized) {
    mixpanel.init(MIXPANEL_TOKEN, {
      debug: false,
      persistence: "localStorage",
      track_pageview: false, // we'll handle pageview manually
      autocapture: true,
      record_sessions_percent: 100,
      ignore_dnt: true,
      record_mask_text_selector: "", //unmask all text elements
      record_block_selector: "",
    });
    initialized = true;
  }
};

export const getDistinctId = (): string => {
  initMixpanel();
  return mixpanel.get_distinct_id();
};

export const trackEvent = (event: string, props: Record<string, any> = {}) => {
  initMixpanel();
  mixpanel.track(event, props);
};

export const identifyUser = (userId: string) => {
  initMixpanel();
  mixpanel.identify(userId);
};

export const aliasUser = (newId: string) => {
  initMixpanel();
  mixpanel.alias(newId);
};

export const setUserProfile = (props: Record<string, any>) => {
  initMixpanel();
  mixpanel.people.set(props);
};

export const trackPageView = (props = {}) => {
  initMixpanel();
  mixpanel.track("$mp_web_page_view", props);
};
