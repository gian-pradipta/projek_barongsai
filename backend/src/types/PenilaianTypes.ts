export type Penilaian = {
    "tim_id" : number,
    "juri_id": number,
    "sopan_santun": number,
    "judul_alur": number,
    "bentuk": number,
    "ekspresi": number,
    "musik": number,
    "tradisional": number,
    "komposisi": number,
    "hasil_permainan": number,
    "keterampilan": number,
    "seragam": number,
    "time": number,
    "deduksi":number ,
    "sum"? : number,
    "average"? : number,
    "final_score"? : number,
    "hijau": number,
    "kuning": number,
    "hitam": number,
    "merah": number,
    "noc"?: string,
}

export type PenilaianNaga = {
  pache : number,
  youlong : number,
  chuanten : number,
  fanguen : number,
  zutuzaoxing : number,
  semangat : number,
  peralatan : number,
  keserasian : number,
  tingkat_kesulitan : number,
  time : number,
  kejuaraan_id : number,
  tim_id : number,
  juri_id : number,
  deduksi:number ,
  sum? : number,
  average? : number,
  final_score? : number,
  hijau: number,
  kuning: number,
  hitam: number,
  merah: number,
  noc?: string,
}

export type formPenilaianNaga = {
  pache : number,
  youlong : number,
  chuanten : number,
  fanguen : number,
  zutuzaoxing : number,
  semangat : number,
  peralatan : number,
  keserasian : number,
  tingkat_kesulitan : number,
  time : number,
  kejuaraan_id : number,
  tim_id : number,
  juri_id : number,
}

export type TeamScoreSummary = {
  total_judges_scores: number;
  avg_judge_scores: number;
  array_of_scores: number[];
  average_middle_three: number;
  rank? : number;
};

export type ScoresPerTeam = {
    [tim_id: number]: {
      penilaian: Penilaian[];
    };
}

export type ScoresPerTeamAndSummary = {
    [tim_id: number]: {
      penilaian: Penilaian[];
    } & TeamScoreSummary;
};

export type Deduksi = {
  hijau: number,
  kuning: number,
  hitam: number,
  merah: number,
}