import { string } from "zod";
import { IPenilaian, Penilaian, ScoresPerTeam, ScoresPerTeamAndSummary } from "../types/PenilaianTypes"

export const round = (num : number) => {
    const roundedDown = Math.floor(num * 100)/100;
    return roundedDown;
}

export const addFloat = (...nums: number[]) => {
    if (nums.length === 0) return 0;

    const maxDecimals = nums.reduce((max, n) => {
        const decimals = (String(n).split(".")[1] || "").length;
        return Math.max(max, decimals);
    }, 0);

    const factor = Math.pow(10, maxDecimals);

    const sum = nums.reduce((total, n) => total + Math.round(n * factor), 0);
    return Number((sum / factor).toFixed(2));
};

export const divideFloat = (a: number, b: number) => {
    if (b === 0) throw new Error("Division by zero");
    const aDecimals = (String(a).split(".")[1] || "").length;
    const bDecimals = (String(b).split(".")[1] || "").length;
    const aInt = Number(String(a).replace(".", ""));
    const bInt = Number(String(b).replace(".", ""));
    const factor = Math.pow(10, bDecimals - aDecimals);
    return Number((aInt / bInt * factor).toFixed(2));
};

const averageMiddleThree = (arr: number[]): number => {
    if (arr.length < 3) {
        throw new Error("Array must have at least 3 elements");
    }
    arr.sort((a,b) => a - b);
    if (arr.length == 5 || arr.length == 7) {
        const scores = arr.slice(1,-1);
        const total = scores.reduce((total, score) => addFloat(total, score) , 0)
        return divideFloat(total, scores.length);
    }
    if (arr.length == 9) {
        const scores = arr.slice(2,-2);
        const total = scores.reduce((total, score) =>  addFloat(total, score) , 0)
        return divideFloat(total, scores.length);
    }
    return 0;
}

const getFirstPenilaian = <T extends IPenilaian> (data : ScoresPerTeam<T>, timId : number) => {
    const teamScore = data[timId];
    return teamScore.penilaian[0];
}

export const analyzeJudgeScores = <T extends IPenilaian>(data : ScoresPerTeam<T>) : ScoresPerTeamAndSummary <T> => {
    const returnData : ScoresPerTeamAndSummary<T> = {};
    for (const timId in data) {
        let sumOfJudgesScores = 0
        let arrayOfScores : number[] = []
        let avgJudgeScores = 0
        let avgMidThree = 0
        let n = 0;
        const firstScore = getFirstPenilaian(data, Number(timId));
        data[timId].penilaian.forEach((p) => {
            sumOfJudgesScores = addFloat(sumOfJudgesScores,p.final_score ?? 0);
            arrayOfScores.push(p.final_score ?? 0)
            n++
        })
        avgJudgeScores = divideFloat(sumOfJudgesScores, n);
        arrayOfScores.sort((a, b) => a - b);
        avgMidThree = averageMiddleThree(arrayOfScores)
        const summary = {
            total_judges_scores: sumOfJudgesScores,
            array_of_scores : arrayOfScores,
            avg_judge_scores : avgJudgeScores,
            average_middle_three: avgMidThree,
            final_score: addFloat(avgMidThree, - firstScore.juri_atas_deduksi),
            tim_nama : firstScore.tim_nama,
            locked: firstScore.locked,
            time: firstScore.time  
        }
        returnData[timId] = { penilaian: data[timId].penilaian, ...summary }
    }
    const ranks = Object.keys(returnData).map((timId) => {return {timId: timId, score: returnData[Number(timId)].average_middle_three}})
    ranks.sort((x, y) => y.score - x.score)
    let n = 0;
    ranks.forEach((rank) => {
        n++;
        returnData[Number(rank.timId)].rank = n;
    })
    return returnData
}