/**
 * templates.ts
 *
 * Public entry point for the resume template system.
 * Individual templates live in ./templates/<name>.ts
 * Shared utilities live in ./templates/_shared.ts
 */

import type { ResumeSection, ResumeTemplate } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";

import { renderAthens } from "./templates/athens";
import { renderParis } from "./templates/paris";
import { renderAmsterdam } from "./templates/amsterdam";
import { renderStockholm } from "./templates/stockholm";
import { renderBerlin } from "./templates/berlin";
import { renderNewYork } from "./templates/new_york";
import { renderLondon } from "./templates/london";
import { renderHelsinki } from "./templates/helsinki";
import { renderPrague } from "./templates/prague";
import { renderShanghai } from "./templates/shanghai";
import { renderBrussels } from "./templates/brussels";
import { renderVienna } from "./templates/vienna";
import { renderSydney } from "./templates/sydney";
import { renderSantiago } from "./templates/santiago";
import { renderTokyo } from "./templates/tokyo";
import { renderChicago } from "./templates/chicago";
import { renderGriffin } from "./templates/griffin";
import { renderLincolnPark } from "./templates/lincoln_park";
import { renderMarion } from "./templates/marion";
import { renderPassaic } from "./templates/passaic";
import { renderCleanBlue } from "./templates/cleanblue";
import { renderCorporate } from "./templates/corporate";
import { renderGeneralAts } from "./templates/general_ats";
import { renderProfessionalMan } from "./templates/professional_man";
import { renderTaxes } from "./templates/taxes";
import { renderTokio } from "./templates/tokio";
import { renderRk01 } from "./templates/rk_01";
import { renderRk02 } from "./templates/rk_02";
import { renderRk03 } from "./templates/rk_03";
import { renderRk04 } from "./templates/rk_04";
import { renderRk05 } from "./templates/rk_05";
import { renderRk06 } from "./templates/rk_06";
import { renderRk07 } from "./templates/rk_07";
import { renderRk08 } from "./templates/rk_08";
import { renderRk09 } from "./templates/rk_09";
import { renderRk10 } from "./templates/rk_10";
import { renderRk11 } from "./templates/rk_11";
import { renderRk12 } from "./templates/rk_12";
import { renderRk13 } from "./templates/rk_13";
import { renderPro01 } from "./templates/pro_01";
import { renderPro02 } from "./templates/pro_02";
import { renderPro03 } from "./templates/pro_03";
import { renderPro04 } from "./templates/pro_04";
import { renderPro05 } from "./templates/pro_05";
import { renderPro06 } from "./templates/pro_06";
import { renderPro07 } from "./templates/pro_07";
import { renderPro08 } from "./templates/pro_08";
import { renderPro09 } from "./templates/pro_09";
import { renderPro10 } from "./templates/pro_10";
import { renderPro11 } from "./templates/pro_11";
import { renderPro12 } from "./templates/pro_12";
import { renderPro13 } from "./templates/pro_13";
import { renderPro14 } from "./templates/pro_14";
import { renderPro15 } from "./templates/pro_15";
import { renderPro16 } from "./templates/pro_16";
import { renderPro17 } from "./templates/pro_17";
import { renderPro18 } from "./templates/pro_18";
import { renderPro19 } from "./templates/pro_19";
import { renderPro20 } from "./templates/pro_20";
import { renderPro21 } from "./templates/pro_21";
import { renderPro22 } from "./templates/pro_22";
import { renderPro23 } from "./templates/pro_23";
import { renderPro24 } from "./templates/pro_24";
import { renderPro25 } from "./templates/pro_25";
import { renderPro26 } from "./templates/pro_26";
import { renderPro27 } from "./templates/pro_27";
import { renderPro28 } from "./templates/pro_28";
import { renderPro29 } from "./templates/pro_29";
import { renderPro30 } from "./templates/pro_30";
import { renderPro31 } from "./templates/pro_31";
import { renderPro32 } from "./templates/pro_32";
import { renderPro33 } from "./templates/pro_33";
import { renderPro34 } from "./templates/pro_34";
import { renderPro35 } from "./templates/pro_35";
import { renderPro36 } from "./templates/pro_36";
import { renderPro37 } from "./templates/pro_37";
import { renderPro38 } from "./templates/pro_38";
import { renderPro39 } from "./templates/pro_39";
import { renderPro40 } from "./templates/pro_40";
import { renderPro41 } from "./templates/pro_41";
import { renderPro42 } from "./templates/pro_42";
import { renderPro43 } from "./templates/pro_43";
import { renderPro44 } from "./templates/pro_44";
import { renderPro45 } from "./templates/pro_45";
import { renderPro46 } from "./templates/pro_46";
import { renderPro47 } from "./templates/pro_47";
import { renderPro48 } from "./templates/pro_48";
import { renderPro49 } from "./templates/pro_49";
import { renderPro50 } from "./templates/pro_50";
import { renderPro51 } from "./templates/pro_51";
import { renderPro52 } from "./templates/pro_52";
import { renderPro53 } from "./templates/pro_53";
import { renderPro54 } from "./templates/pro_54";
import { renderPro55 } from "./templates/pro_55";
import { renderPro56 } from "./templates/pro_56";
import { renderPro57 } from "./templates/pro_57";
import { renderPro58 } from "./templates/pro_58";
import { renderPro59 } from "./templates/pro_59";
import { renderPro60 } from "./templates/pro_60";
import { renderPro61 } from "./templates/pro_61";
import { renderPro62 } from "./templates/pro_62";
import { renderPro63 } from "./templates/pro_63";
import { renderPro64 } from "./templates/pro_64";
import { renderPro65 } from "./templates/pro_65";
import { renderPro66 } from "./templates/pro_66";
import { renderPro67 } from "./templates/pro_67";
import { renderPro68 } from "./templates/pro_68";
import { renderPro69 } from "./templates/pro_69";
import { renderModernSingle } from "./templates/modern";

// Re-export shared utilities so existing importers of templates.ts keep working
export { escapeHtml } from "./templates/_shared";

export function renderResumeTemplate(
  data: ResumeSection,
  template: ResumeTemplate = "modern",
  options?: ResumeRenderOptions
) {
  switch (template) {
    case "athens":
      return renderAthens(data, options);
    case "paris":
      return renderParis(data, options);
    case "amsterdam":
      return renderAmsterdam(data, options);
    case "stockholm":
      return renderStockholm(data, options);
    case "berlin":
      return renderBerlin(data, options);
    case "new_york":
      return renderNewYork(data, options);
    case "london":
      return renderLondon(data, options);
    case "helsinki":
      return renderHelsinki(data, options);
    case "prague":
      return renderPrague(data, options);
    case "shanghai":
      return renderShanghai(data, options);
    case "brussels":
      return renderBrussels(data, options);
    case "vienna":
      return renderVienna(data, options);
    case "sydney":
      return renderSydney(data, options);
    case "santiago":
      return renderSantiago(data, options);
    case "tokyo":
      return renderTokyo(data, options);
    case "chicago":
      return renderChicago(data, options);
    case "griffin":
      return renderGriffin(data, options);
    case "lincoln_park":
      return renderLincolnPark(data, options);
    case "marion":
      return renderMarion(data, options);
    case "passaic":
      return renderPassaic(data, options);
    case "cleanblue":
      return renderCleanBlue(data, options);
    case "corporate":
      return renderCorporate(data, options);
    case "general_ats":
      return renderGeneralAts(data, options);
    case "professional_man":
      return renderProfessionalMan(data, options);
    case "taxes":
      return renderTaxes(data, options);
    case "tokio":
      return renderTokio(data, options);
    case "rk_01":
      return renderRk01(data, options);
    case "rk_02":
      return renderRk02(data, options);
    case "rk_03":
      return renderRk03(data, options);
    case "rk_04":
      return renderRk04(data, options);
    case "rk_05":
      return renderRk05(data, options);
    case "rk_06":
      return renderRk06(data, options);
    case "rk_07":
      return renderRk07(data, options);
    case "rk_08":
      return renderRk08(data, options);
    case "rk_09":
      return renderRk09(data, options);
    case "rk_10":
      return renderRk10(data, options);
    case "rk_11":
      return renderRk11(data, options);
    case "rk_12":
      return renderRk12(data, options);
    case "rk_13":
      return renderRk13(data, options);
    case "pro_01":
      return renderPro01(data, options);
    case "pro_02":
      return renderPro02(data, options);
    case "pro_03":
      return renderPro03(data, options);
    case "pro_04":
      return renderPro04(data, options);
    case "pro_05":
      return renderPro05(data, options);
    case "pro_06":
      return renderPro06(data, options);
    case "pro_07":
      return renderPro07(data, options);
    case "pro_08":
      return renderPro08(data, options);
    case "pro_09":
      return renderPro09(data, options);
    case "pro_10":
      return renderPro10(data, options);
    case "pro_11":
      return renderPro11(data, options);
    case "pro_12":
      return renderPro12(data, options);
    case "pro_13":
      return renderPro13(data, options);
    case "pro_14":
      return renderPro14(data, options);
    case "pro_15":
      return renderPro15(data, options);
    case "pro_16":
      return renderPro16(data, options);
    case "pro_17":
      return renderPro17(data, options);
    case "pro_18":
      return renderPro18(data, options);
    case "pro_19":
      return renderPro19(data, options);
    case "pro_20":
      return renderPro20(data, options);
    case "pro_21":
      return renderPro21(data, options);
    case "pro_22":
      return renderPro22(data, options);
    case "pro_23":
      return renderPro23(data, options);
    case "pro_24":
      return renderPro24(data, options);
    case "pro_25":
      return renderPro25(data, options);
    case "pro_26":
      return renderPro26(data, options);
    case "pro_27":
      return renderPro27(data, options);
    case "pro_28":
      return renderPro28(data, options);
    case "pro_29":
      return renderPro29(data, options);
    case "pro_30":
      return renderPro30(data, options);
    case "pro_31":
      return renderPro31(data, options);
    case "pro_32":
      return renderPro32(data, options);
    case "pro_33":
      return renderPro33(data, options);
    case "pro_34":
      return renderPro34(data, options);
    case "pro_35":
      return renderPro35(data, options);
    case "pro_36":
      return renderPro36(data, options);
    case "pro_37":
      return renderPro37(data, options);
    case "pro_38":
      return renderPro38(data, options);
    case "pro_39":
      return renderPro39(data, options);
    case "pro_40":
      return renderPro40(data, options);
    case "pro_41":
      return renderPro41(data, options);
    case "pro_42":
      return renderPro42(data, options);
    case "pro_43":
      return renderPro43(data, options);
    case "pro_44":
      return renderPro44(data, options);
    case "pro_45":
      return renderPro45(data, options);
    case "pro_46":
      return renderPro46(data, options);
    case "pro_47":
      return renderPro47(data, options);
    case "pro_48":
      return renderPro48(data, options);
    case "pro_49":
      return renderPro49(data, options);
    case "pro_50":
      return renderPro50(data, options);
    case "pro_51":
      return renderPro51(data, options);
    case "pro_52":
      return renderPro52(data, options);
    case "pro_53":
      return renderPro53(data, options);
    case "pro_54":
      return renderPro54(data, options);
    case "pro_55":
      return renderPro55(data, options);
    case "pro_56":
      return renderPro56(data, options);
    case "pro_57":
      return renderPro57(data, options);
    case "pro_58":
      return renderPro58(data, options);
    case "pro_59":
      return renderPro59(data, options);
    case "pro_60":
      return renderPro60(data, options);
    case "pro_61":
      return renderPro61(data, options);
    case "pro_62":
      return renderPro62(data, options);
    case "pro_63":
      return renderPro63(data, options);
    case "pro_64":
      return renderPro64(data, options);
    case "pro_65":
      return renderPro65(data, options);
    case "pro_66":
      return renderPro66(data, options);
    case "pro_67":
      return renderPro67(data, options);
    case "pro_68":
      return renderPro68(data, options);
    case "pro_69":
      return renderPro69(data, options);
    case "classic":
    case "minimal":
    case "professional":
    case "creative":
    case "modern":
    default:
      return renderModernSingle(data, options);
  }
}
