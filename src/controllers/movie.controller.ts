import { Request, Response } from "express";

import { createMovieService, deleteMovieService, fetchMoviesService, getMovieService, updateMovieService } from "../services/movie.service";
import { errorResponseBody, successResponseBody } from "../utils/responseBody";

const createMovieController = async (req: Request, res: Response) => {
    try {
        const movie = await createMovieService(req.body)
        return res.status(201).json({
            success: true,
            message: "Movie created successfully",
            error: {},
            data: movie
        })
    } catch (error: any) {
        return res.status(500).json({
            message: "Error creating movie",
            error: error.message,
            success: true,
            data: {}
        })
    }
}

const deleteMovieController = async (req: Request, res: Response) => {
    const { movieId } = req.params
    try {
        const response = await deleteMovieService(movieId as string)
        if (response && 'err' in response) {
            errorResponseBody.err = (response as any).err;
            return res.status((response as any).code).json(errorResponseBody);
        }
        successResponseBody.data = response!
        return res.status(200).json(successResponseBody)

    } catch (error: any) {
        return res.status(500).json({
            message: "Error deleting movie",
            error: error.message,
            success: false,
            data: {}
        })
    }
}

const getMovieController = async (req: Request, res: Response) => {
    const { movieId } = req.params
    try {
        const response = await getMovieService(movieId as string);
        if (response === null) {
            return res.status(404).json({
                message: "Movie not found",
                error: {},
                success: false,
                data: {}
            })
        }
        return res.status(200).json({
            success: true,
            message: "Movie fetched successfully",
            error: {},
            data: response
        })
    } catch (error: any) {
        return res.status(500).json({
            message: "Error fetching movie",
            error: error.message,
            success: false,
            data: {}
        })
    }
}

const updateMovieController = async (req: Request, res: Response) => {
    try {
        const { movieId } = req.params;
        const response = await updateMovieService(movieId as string, req.body);
        if (response && 'err' in response) {
            errorResponseBody.err = (response as any).err;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response!;
        return res.status(200).json(successResponseBody)
    } catch (error: any) {
        console.log(error);
        errorResponseBody.err = error.message;
        return res.status(500).json(errorResponseBody);
    }
}

const fetchMovieController = async (req: Request, res: Response) => {
    try {
        const response = await fetchMoviesService(req.query);
        if (response && 'err' in response) {
            errorResponseBody.err = (response as any).err;
            return res.status(response.code).json(errorResponseBody);
        }
        successResponseBody.data = response!;
        return res.status(200).json(successResponseBody);
    } catch (error: any) {
        console.error(error)
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody)
    }
}

export {
    createMovieController,
    deleteMovieController,
    getMovieController,
    updateMovieController,
    fetchMovieController
}