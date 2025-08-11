import { IPenilaian, ScoresPerTeam, ScoresPerTeamAndSummary } from "../types/PenilaianTypes"

const averageMiddleThree = (arr: number[]): number => {
    if (arr.length < 3) {
        throw new Error("Array must have at least 3 elements");
    }
    const sorted: number[] = [...arr].sort((a, b) => a - b);
    const mid: number = Math.floor(sorted.length / 2);
    const middleThree: number[] = sorted.slice(mid - 1, mid + 2);
    const sum: number = middleThree.reduce((acc, val) => acc + val, 0);
    return sum / 3;
}

export const analyzeJudgeScores = <T extends IPenilaian>(data : ScoresPerTeam<T>) : ScoresPerTeamAndSummary <T> => {
    const returnData : ScoresPerTeamAndSummary<T> = {};
    for (const timId in data) {
        let sumOfJudgesScores = 0
        let arrayOfScores : number[] = []
        let avgJudgeScores = 0
        let avgMidThree = 0
        let n = 0;
        data[timId].penilaian.forEach((p) => {
            sumOfJudgesScores += p.final_score ?? 0
            arrayOfScores.push(p.final_score ?? 0)
            n++
        })
        avgJudgeScores = sumOfJudgesScores / n;
        arrayOfScores.sort((a, b) => a - b);
        avgMidThree = averageMiddleThree(arrayOfScores)
        const summary = {
            total_judges_scores: sumOfJudgesScores,
            array_of_scores : arrayOfScores,
            avg_judge_scores : avgJudgeScores,
            average_middle_three: avgMidThree,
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