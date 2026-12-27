import researchHousesData from "./research-houses.json";

export type ImageDimensions = {
  width: number;
  height: number;
};

export const imageDimensions: Record<string, ImageDimensions> = {
  "/images/IT 회사 인테리어/2-1.png": { width: 1741, height: 903 },
  "/images/IT 회사 인테리어/2-2.png": { width: 1741, height: 903 },
  "/images/IT 회사 인테리어/2-3.png": { width: 1741, height: 903 },
  "/images/IT 회사 인테리어/2-4.png": { width: 1741, height: 903 },
  "/images/IT 회사 인테리어/2-5.png": { width: 1743, height: 902 },
  "/images/IT 회사 인테리어/3-1.png": { width: 1743, height: 902 },
  "/images/IT 회사 인테리어/3-2.png": { width: 1743, height: 902 },
  "/images/IT 회사 인테리어/3-3수정.png": { width: 1737, height: 906 },
  "/images/IT 회사 인테리어/3-4.png": { width: 1736, height: 906 },
  "/images/IT 회사 인테리어/3-5.png": { width: 1736, height: 906 },
  "/images/IT 회사 인테리어/3-6.png": { width: 1737, height: 906 },
  "/images/IT 회사 인테리어/4-1.png": { width: 1736, height: 906 },
  "/images/IT 회사 인테리어/4-2.png": { width: 1736, height: 906 },
  "/images/IT 회사 인테리어/5-1.png": { width: 1736, height: 906 },
  "/images/IT 회사 인테리어/5-2.png": { width: 1736, height: 906 },
  "/images/IT 회사 인테리어/메인.png": { width: 1736, height: 906 },
  "/images/cafe interior/01.jpg": { width: 2752, height: 1536 },
  "/images/cafe interior/02.png": { width: 2752, height: 1536 },
  "/images/cafe interior/03.png": { width: 2752, height: 1536 },
  "/images/cafe interior/04.png": { width: 2752, height: 1536 },
  "/images/concept visualization works/acuarium/a1.avif": { width: 3820, height: 2183 },
  "/images/concept visualization works/acuarium/a2.avif": { width: 3840, height: 2198 },
  "/images/concept visualization works/acuarium/a3.avif": { width: 3820, height: 2183 },
  "/images/concept visualization works/stage/1.avif": { width: 3840, height: 2145 },
  "/images/concept visualization works/stage/2.PNG": { width: 2912, height: 1632 },
  "/images/concept visualization works/stage/3.PNG": { width: 2912, height: 1632 },
  "/images/Custom Game Console Shell/1.JPG": { width: 627, height: 1200 },
  "/images/Custom Game Console Shell/2.JPG": { width: 1024, height: 1516 },
  "/images/Custom Game Console Shell/3 .JPG": { width: 2554, height: 1616 },
  "/images/Custom Game Console Shell/4.JPG": { width: 2559, height: 1608 },
  "/images/Custom Game Console Shell/5.JPG": { width: 1080, height: 1440 },
  "/images/Custom Game Console Shell/6.JPG": { width: 1080, height: 1440 },
  "/images/Custom Game Console Shell/7.JPG": { width: 1080, height: 1440 },
  "/images/Custom Game Console Shell/8.png": { width: 1086, height: 1448 },
  "/images/Custom Game Console Shell/9.png": { width: 1086, height: 1448 },
  "/images/Custom Game Console Shell/10.png": { width: 1086, height: 1448 },
  "/images/design explorations/01.png": { width: 1408, height: 768 },
  "/images/design explorations/02.png": { width: 1254, height: 1254 },
  "/images/film stage set design/01_human/01_letters.png": { width: 3168, height: 1344 },
  "/images/film stage set design/01_human/02_frozen.png": { width: 3168, height: 1344 },
  "/images/film stage set design/01_human/03_forgotten.png": { width: 3168, height: 1344 },
  "/images/film stage set design/01_human/04_goodbye.png": { width: 3168, height: 1344 },
  "/images/film stage set design/01_human/05_applause.png": { width: 3168, height: 1344 },
  "/images/film stage set design/01_human/06_missing.png": { width: 3168, height: 1344 },
  "/images/film stage set design/01_human/07_promise.png": { width: 3168, height: 1344 },
  "/images/film stage set design/01_human/08_hope.png": { width: 3168, height: 1344 },
  "/images/film stage set design/01_human/09_waiting.png": { width: 3168, height: 1344 },
  "/images/film stage set design/01_human/10_windows.png": { width: 3168, height: 1344 },
  "/images/film stage set design/02_the last 24 hour/01_last_screening.png": { width: 3168, height: 1344 },
  "/images/film stage set design/02_the last 24 hour/02_final_class.jpg": { width: 3168, height: 1344 },
  "/images/film stage set design/02_the last 24 hour/03_last_train.png": { width: 3168, height: 1344 },
  "/images/film stage set design/02_the last 24 hour/04_closing_time.jpg": { width: 3168, height: 1344 },
  "/images/film stage set design/02_the last 24 hour/05_checkout.png": { width: 3168, height: 1344 },
  "/images/film stage set design/02_the last 24 hour/06_last_performance.png": { width: 3168, height: 1344 },
  "/images/film stage set design/02_the last 24 hour/07_the_last_shift.png": { width: 3168, height: 1344 },
  "/images/film stage set design/02_the last 24 hour/08_empty_shelves.png": { width: 3168, height: 1344 },
  "/images/film stage set design/02_the last 24 hour/09_final_service.png": { width: 3168, height: 1344 },
  "/images/film stage set design/02_the last 24 hour/11_the_last_wedding_hall.png": { width: 3168, height: 1344 },
  "/images/film stage set design/02_the last 24 hour/12_the_lost_terminal.jpg": { width: 3168, height: 1344 },
  "/images/film stage set design/02_the last 24 hour/13_the_last_dance.jpg": { width: 3168, height: 1344 },
  "/images/hanok/b1.png": { width: 2752, height: 1536 },
  "/images/hanok/b2.avif": { width: 3840, height: 2160 },
  "/images/hanok/b3.avif": { width: 3840, height: 2160 },
  "/images/hanok/b4.avif": { width: 3840, height: 2160 },
  "/images/hanok/b5.png": { width: 3628, height: 2041 },
  "/images/nsc science center/3_ph.png": { width: 3392, height: 1920 },
  "/images/nsc science center/강연_001.png": { width: 4096, height: 2304 },
  "/images/nsc science center/강연_002.png": { width: 4096, height: 2304 },
  "/images/nsc science center/파티_003.avif": { width: 3840, height: 2160 },
  "/images/nsc science center/파티_005.avif": { width: 3840, height: 2160 },
  "/images/oil depot cultural renewal/1.jpg": { width: 4096, height: 2304 },
  "/images/oil depot cultural renewal/10.png": { width: 4096, height: 2304 },
  "/images/oil depot cultural renewal/11.avif": { width: 3840, height: 2160 },
  "/images/oil depot cultural renewal/12.avif": { width: 3840, height: 2160 },
  "/images/oil depot cultural renewal/13.avif": { width: 3840, height: 2160 },
  "/images/oil depot cultural renewal/14.avif": { width: 3840, height: 2160 },
  "/images/oil depot cultural renewal/15.avif": { width: 3840, height: 2160 },
  "/images/oil depot cultural renewal/16.avif": { width: 3840, height: 2160 },
  "/images/oil depot cultural renewal/2.jpg": { width: 4096, height: 2304 },
  "/images/oil depot cultural renewal/3.png": { width: 4096, height: 2304 },
  "/images/oil depot cultural renewal/4.png": { width: 4096, height: 2304 },
  "/images/oil depot cultural renewal/5.png": { width: 4096, height: 2304 },
  "/images/oil depot cultural renewal/6.avif": { width: 3840, height: 2160 },
  "/images/oil depot cultural renewal/7.avif": { width: 3840, height: 2160 },
  "/images/oil depot cultural renewal/8.png": { width: 4096, height: 2304 },
  "/images/oil depot cultural renewal/9.avif": { width: 3840, height: 2160 },
  "/images/orbit/26-0430 3F 라운지.png": { width: 3072, height: 1728 },
  "/images/orbit/26-0430 리테일 & 프리미엄 F&B.png": { width: 2752, height: 1536 },
  "/images/orbit/26-0508 Orbyt Section.avif": { width: 3840, height: 2160 },
  "/images/orbit/26-0508 night.avif": { width: 3840, height: 2160 },
  "/images/orbit/26-0519 Orbyt Section 확장.avif": { width: 3840, height: 1728 },
  "/images/orbit/2_night.png": { width: 3840, height: 2160 },
  "/images/orbit/C1-가을_k_p.avif": { width: 3840, height: 2160 },
  "/images/orbit/C1-겨울_k_p.avif": { width: 3840, height: 2160 },
  "/images/orbit/orbit-1f01.png": { width: 4096, height: 2304 },
  "/images/orbit/orbit-1f02.png": { width: 4096, height: 2304 },
  "/images/orbit/orbit-1f03.avif": { width: 3840, height: 2160 },
  "/images/orbit/orbit-1f04.avif": { width: 3840, height: 2143 },
  "/images/orbit/orbit-1f05.png": { width: 4096, height: 2304 },
  "/images/orbit/orbit-1f06.avif": { width: 3840, height: 2160 },
  "/images/orbit/orbit-hero.avif": { width: 3840, height: 2160 },
  "/images/orbit/orbit-hero01.avif": { width: 3840, height: 2160 },
  "/images/orbit/orbit-hero02.png": { width: 3840, height: 2160 },
  "/images/orbit/orbit-hero03.avif": { width: 3840, height: 2160 },
  "/images/orbit/orbit-hero04.avif": { width: 3840, height: 2160 },
  "/images/orbit/플라네타리움_초실사_렌더.png": { width: 2048, height: 2048 },
  "/images/residential interior design/1.png": { width: 2752, height: 1536 },
  "/images/residential interior design/10.png": { width: 1376, height: 768 },
  "/images/residential interior design/11.png": { width: 1376, height: 768 },
  "/images/residential interior design/12.png": { width: 1376, height: 768 },
  "/images/residential interior design/13.png": { width: 1376, height: 768 },
  "/images/residential interior design/2.png": { width: 2752, height: 1536 },
  "/images/residential interior design/3.png": { width: 2752, height: 1536 },
  "/images/residential interior design/4.png": { width: 2752, height: 1536 },
  "/images/residential interior design/5.png": { width: 2752, height: 1536 },
  "/images/residential interior design/6.png": { width: 2752, height: 1536 },
  "/images/residential interior design/7.png": { width: 2752, height: 1536 },
  "/images/residential interior design/8.png": { width: 2752, height: 1536 },
  "/images/residential interior design/9.png": { width: 1376, height: 768 },
  "/images/국립밀양기상과학관/01.png": { width: 2752, height: 1536 },
  "/images/국립밀양기상과학관/02.png": { width: 2752, height: 1536 },
  "/images/부산모터스튜디오/01.png": { width: 3000, height: 1000 },
  "/images/부산모터스튜디오/02.png": { width: 1920, height: 1080 },
  "/images/부산모터스튜디오/03.png": { width: 1920, height: 1080 },
  "/images/부산모터스튜디오/04.png": { width: 1920, height: 1080 },
  "/images/부산모터스튜디오/05.png": { width: 2171, height: 1139 },
  "/images/부산모터스튜디오/21.png": { width: 3000, height: 1000 },
  "/images/부산모터스튜디오/22.png": { width: 1920, height: 1080 },
  "/images/부산모터스튜디오/23.png": { width: 1920, height: 1080 },
  "/images/부산모터스튜디오/24.png": { width: 1920, height: 1080 },
  "/images/부산모터스튜디오/25.png": { width: 2171, height: 1139 },
  "/images/hyundai-motorstudio-christmas/01.png": { width: 1672, height: 941 },
  "/images/hyundai-motorstudio-christmas/02.png": { width: 1448, height: 1086 },
  "/images/hyundai-motorstudio-christmas/03.png": { width: 941, height: 1672 },
  "/images/hyundai-motorstudio-christmas/04.png": { width: 3724, height: 2095 },
  "/images/hyundai-motorstudio-christmas/05.png": { width: 3724, height: 2095 },
  "/images/hyundai-motorstudio-christmas/06.png": { width: 3724, height: 2095 },
  "/images/hyundai-motorstudio-christmas/07.png": { width: 3724, height: 2095 },
  "/images/hyundai-motorstudio-christmas/08.png": { width: 3724, height: 2095 },
  "/images/hyundai-motorstudio-christmas/09.png": { width: 3724, height: 2095 },
  "/images/hyundai-motorstudio-christmas/10.png": { width: 3724, height: 2095 },
  "/images/hyundai-motorstudio-christmas/11.png": { width: 3724, height: 2095 },
  "/images/hyundai-motorstudio-christmas/12.png": { width: 3724, height: 2095 },
  "/images/hyundai-motorstudio-christmas/13.png": { width: 3724, height: 2095 },
  "/images/hyundai-motorstudio-christmas/14.png": { width: 3719, height: 2095 },
  "/images/hyundai-motorstudio-christmas/15.png": { width: 3719, height: 2095 },
  "/images/강릉 메타버스 체험관/01.png": { width: 2016, height: 1344 },
  "/images/강릉 메타버스 체험관/02.png": { width: 2752, height: 1536 },
  "/images/강릉 메타버스 체험관/03.png": { width: 2752, height: 1536 },
  "/images/국립대구박물관/01.png": { width: 2752, height: 1536 },
  "/images/국립대구박물관/02.png": { width: 2752, height: 1536 },
  "/images/국립대구박물관/03.png": { width: 2752, height: 1536 },
  "/images/국립대구박물관/04.png": { width: 2752, height: 1536 },
  "/images/국립대구박물관/05.png": { width: 2752, height: 1536 },
  "/images/국립대구박물관/06.png": { width: 2752, height: 1536 },
  "/images/국립대구박물관/07.png": { width: 2752, height: 1536 },
  "/images/국립서해안기후대기센터/01.png": { width: 2752, height: 1536 },
  "/images/국립서해안기후대기센터/02.png": { width: 2752, height: 1536 },
  "/images/국립서해안기후대기센터/03.png": { width: 2752, height: 1536 },
  "/images/국립서해안기후대기센터/04.png": { width: 2752, height: 1536 },
  "/images/국립서해안기후대기센터/05.png": { width: 2752, height: 1536 },
  "/images/국립서해안기후대기센터/06.png": { width: 2752, height: 1536 },
  "/images/국립서해안기후대기센터/07.png": { width: 2752, height: 1536 },
  "/images/금산뿌리깊은인삼체험마을/01.png": { width: 2752, height: 1536 },
  "/images/금산뿌리깊은인삼체험마을/02.png": { width: 2752, height: 1536 },
  "/images/금산뿌리깊은인삼체험마을/03.png": { width: 2752, height: 1536 },
  "/images/금산뿌리깊은인삼체험마을/04.png": { width: 2752, height: 1536 },
  "/images/뉴욕한인교회/01.png": { width: 2752, height: 1536 },
  "/images/뉴욕한인교회/02.png": { width: 2752, height: 1536 },
  "/images/뉴욕한인교회/03.png": { width: 2752, height: 1536 },
  "/images/신한은행광화문집무실/01.png": { width: 2752, height: 1536 },
  "/images/신한은행광화문집무실/02.png": { width: 2752, height: 1536 },
  "/images/신한은행광화문집무실/03.png": { width: 2752, height: 1536 },
  "/images/신한은행광화문집무실/04.png": { width: 2752, height: 1536 },
  "/images/신한은행광화문집무실/05.png": { width: 2752, height: 1536 },
  "/images/신한은행광화문집무실/06.png": { width: 2752, height: 1536 },
  "/images/신한은행기흥연수원/1-1.jpg": { width: 5849, height: 3899 },
  "/images/신한은행기흥연수원/1-10.jpg": { width: 6000, height: 4000 },
  "/images/신한은행기흥연수원/1-2.jpg": { width: 5572, height: 3715 },
  "/images/신한은행기흥연수원/1-3.jpg": { width: 6000, height: 4000 },
  "/images/신한은행기흥연수원/1-4.jpg": { width: 6000, height: 4000 },
  "/images/신한은행기흥연수원/1-5.jpg": { width: 5722, height: 3815 },
  "/images/신한은행기흥연수원/1-6.jpg": { width: 5856, height: 3904 },
  "/images/신한은행기흥연수원/1-7.jpg": { width: 5762, height: 3841 },
  "/images/신한은행기흥연수원/1-8.jpg": { width: 5689, height: 3793 },
  "/images/신한은행기흥연수원/1-9.jpg": { width: 6000, height: 4000 },
  "/images/신한은행기흥연수원/2-1.png": { width: 2752, height: 1536 },
  "/images/신한은행기흥연수원/2-2.png": { width: 2752, height: 1536 },
  "/images/신한은행기흥연수원/2-3.png": { width: 2752, height: 1536 },
  "/images/신한은행기흥연수원/2-4.png": { width: 2752, height: 1536 },
  "/images/신한은행기흥연수원/2-5.png": { width: 2752, height: 1536 },
  "/images/신한은행기흥연수원/2-6.png": { width: 2752, height: 1536 },
  "/images/신한은행기흥연수원/2-7.png": { width: 2752, height: 1536 },
  "/images/제주국가생약자원관리센터/01.jpg": { width: 2752, height: 1536 },
  "/images/제주국가생약자원관리센터/02.png": { width: 2752, height: 1536 },
  "/images/제주국가생약자원관리센터/03.png": { width: 2752, height: 1536 },
  "/images/제주서귀포감귤박물관/01.png": { width: 2752, height: 1536 },
  "/images/제주서귀포감귤박물관/02.png": { width: 2752, height: 1536 },
  "/images/제주서귀포감귤박물관/03.png": { width: 2752, height: 1536 },
  "/images/제주서귀포감귤박물관/04.png": { width: 2752, height: 1536 },
  "/images/제주서귀포감귤박물관/05.png": { width: 2752, height: 1536 },
  "/images/제주서귀포감귤박물관/06.png": { width: 2752, height: 1536 },
  "/images/홍천동물조각테마파크/01.png": { width: 2752, height: 1536 },
  "/images/홍천동물조각테마파크/02.png": { width: 2752, height: 1536 },
  "/images/홍천동물조각테마파크/03.png": { width: 2752, height: 1536 },
  "/images/홍천동물조각테마파크/04.jpg": { width: 2752, height: 1536 },
  "/images/홍천동물조각테마파크/05.png": { width: 2752, height: 1536 },
  "/images/홍천동물조각테마파크/06.png": { width: 2752, height: 1536 },
};

for (const house of researchHousesData as { id: string; images: { file: string; width: number; height: number }[] }[]) {
  for (const image of house.images) {
    imageDimensions[`/images/design research/${house.id}/${image.file}`] = { width: image.width, height: image.height };
  }
}

function lookupImageDimensions(path: string): ImageDimensions | undefined {
  const direct = imageDimensions[path];
  if (direct) {
    return direct;
  }

  const nfc = path.normalize("NFC");
  if (nfc !== path) {
    const nfcMatch = imageDimensions[nfc];
    if (nfcMatch) {
      return nfcMatch;
    }
  }

  const nfd = path.normalize("NFD");
  if (nfd !== path && nfd !== nfc) {
    const nfdMatch = imageDimensions[nfd];
    if (nfdMatch) {
      return nfdMatch;
    }
  }

  return undefined;
}

export function getImageDimensions(src: string): ImageDimensions {
  const path = src.split("?")[0];
  const direct = lookupImageDimensions(path);
  if (direct) {
    return direct;
  }

  try {
    const decoded = decodeURIComponent(path);
    const decodedMatch = lookupImageDimensions(decoded);
    if (decodedMatch) {
      return decodedMatch;
    }
  } catch {
    // Keep the original path when it is not valid URI encoding.
  }

  throw new Error(`Missing image dimensions for ${src}`);
}
