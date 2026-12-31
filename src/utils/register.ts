export interface HorizonCardInfo {
  type: string;
  name: string;
  description?: string;
}

export function registerHorizonCard(info: HorizonCardInfo) {
  const w = window as any;
  w.customCards = w.customCards || [];
  w.customCards.push({
    type: info.type,
    name: info.name,
    description: info.description || "",
  });
}
