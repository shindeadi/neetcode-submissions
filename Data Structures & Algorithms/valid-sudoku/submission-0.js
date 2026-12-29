class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rows = Array.from({length: 9}, () => ({}))
        const cols = Array.from({length: 9}, () => ({}))
        const subgrid = {}

        for(let r=0; r<9; r++) {
            for(let c=0; c<9; c++) {
                if(board[r][c] === ".") continue;
                const digit = board[r][c]
                const gridId = Math.floor(r/3) + ',' + Math.floor(c/3)

                if(
                    rows[r][digit] ||
                    cols[c][digit] ||
                    (subgrid[gridId] && subgrid[gridId][digit])
                ) return false;

                rows[r][digit] = true;
                cols[c][digit] = true;
                if(!subgrid[gridId]) {
                    subgrid[gridId] = {}
                }
                subgrid[gridId][digit] = true;
            }
        }
        return true;
    }
}
